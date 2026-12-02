"""Check static export links and private PDF isolation."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import os
from urllib.parse import unquote, urljoin, urlsplit

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        self.ids.update(value for key, value in attrs if key == 'id' and value)
        self.links.extend(value for key, value in attrs if key in ('href', 'src') and value)

root = Path(__file__).resolve().parents[1]
private_names = {p.name for p in (root / 'private-documents').glob('*.pdf')}
# The same submitted paper is linked from the 2024 TTK and 2025 OTDK records.
expected_local_counts = Counter(private_names)
if 'tdk-assessment-2024.pdf' in private_names:
    expected_local_counts['tdk-assessment-2024.pdf'] = 2
errors = []
for name in ('out', 'out-local'):
    export = root / name
    base = os.environ.get('NEXT_PUBLIC_BASE_PATH', '').rstrip('/') if name == 'out' else ''
    origin = os.environ.get('NEXT_PUBLIC_SITE_URL', 'https://laxi03.github.io').rstrip('/')
    parsed = {}
    local_counts = {}
    if name == 'out':
        errors.extend(f'{name}: private artifact {p.relative_to(export)}' for p in export.rglob('*')
                      if p.name == 'private-pdfs' or p.name in private_names)
    for file in export.rglob('*.html'):
        content = file.read_text()
        if name == 'out':
            errors.extend(f'{file}: private reference {pdf}' for pdf in private_names if pdf in content)
        page = Page()
        page.feed(content)
        parsed[file] = page
    for file, page in parsed.items():
        relative = file.relative_to(export).as_posix()
        route = relative.removesuffix('index.html') if file.name == 'index.html' else relative
        count = Counter()
        for href in page.links:
            target = urlsplit(urljoin(origin + base + '/' + route, href))
            if target.scheme not in ('http', 'https') or target.netloc != urlsplit(origin).netloc:
                continue
            path = unquote(target.path)
            if base and not path.startswith(base + '/'):
                errors.append(f'{file}: outside build base: {href}')
                continue
            dest = export / path.removeprefix(base).lstrip('/')
            if dest.is_dir():
                dest /= 'index.html'
            if not dest.is_file():
                errors.append(f'{file}: missing {href}')
            elif target.fragment and dest in parsed and unquote(target.fragment) not in parsed[dest].ids:
                errors.append(f'{file}: missing anchor {href}')
            if dest.parent.name == 'private-pdfs':
                count[dest.name] += 1
        if relative in ('hu/index.html', 'en/index.html'):
            local_counts[relative] = count
    for route in ('hu/index.html', 'en/index.html'):
        if route not in local_counts:
            errors.append(f'{name}: missing {route}')
        elif name == 'out-local' and local_counts[route] != expected_local_counts:
            errors.append(f'{name}/{route}: private PDF counts differ: {local_counts[route]}')
    print(f'{name}: checked {len(parsed)} HTML pages')
if errors:
    raise SystemExit('\n'.join(errors))
print('Zero broken internal links. Private PDF isolation and counts verified.')
