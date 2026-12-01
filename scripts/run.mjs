import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const mode = process.argv[2];
const isLocal = mode === 'dev' || mode === 'build-local';
const privateSource = 'private-documents';
const staged = 'public/private-pdfs';

rmSync(staged, { recursive: true, force: true });
if (isLocal && existsSync(privateSource)) {
  mkdirSync(staged, { recursive: true });
  for (const file of readdirSync(privateSource, { withFileTypes: true })) {
    if (!file.isFile() || !/^[a-z0-9-]+\.pdf$/.test(file.name)) continue;
    const source = join(privateSource, file.name);
    if (readFileSync(source).subarray(0, 5).toString() !== '%PDF-') {
      throw new Error('Invalid PDF: ' + source);
    }
    cpSync(source, join(staged, file.name));
  }
}

const args = mode === 'dev' ? ['dev', '--hostname', '127.0.0.1'] : ['build'];
const next = spawn(process.execPath, ['node_modules/next/dist/bin/next', ...args, ...process.argv.slice(3)], {
  stdio: 'inherit',
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1', PORTFOLIO_LOCAL_DOCUMENTS: isLocal ? '1' : '0' },
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => next.kill(signal));
}
next.on('error', error => {
  console.error(error.message);
  process.exitCode = 1;
});
next.on('close', (code, signal) => {
  if (code === 0 && mode === 'build-local') {
    rmSync('out-local', { recursive: true, force: true });
    renameSync('out', 'out-local');
  }
  rmSync(staged, { recursive: true, force: true });
  process.exitCode = code ?? (signal === 'SIGINT' ? 130 : 1);
});
