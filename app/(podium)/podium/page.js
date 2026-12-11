const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://laszloakoskun.hu';
const pageUrl = new URL(base + '/podium/', origin).href;
const portfolio = base + '/en/';
const repo = 'https://github.com/Laxi03/podium';
const latest = repo + '/releases/latest';
const version = '1.1.0';
const download = file => repo + '/releases/download/v' + version + '/' + file;
const img = file => base + '/podium/' + file;

const title = 'Podium: presenter view for LaTeX Beamer PDFs on Mac, Windows and Linux';
const description = 'Free, open-source presenter view for LaTeX Beamer: a timer, the current and next slide, and speaker notes hidden inside the PDF. Native apps for macOS, Windows and Linux, plus a browser version. A modern alternative to pdfpc and Pympress.';

export const metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  keywords: ['Beamer presenter view', 'LaTeX presentation', 'speaker notes', 'pdfpc alternative', 'Pympress alternative', 'PDF presenter macOS', 'Beamer notes', 'Overleaf presentation', 'presenter console', 'PDF presentation timer'],
  authors: [{ name: 'László Ákos Kun', url: new URL(portfolio, origin).href }],
  alternates: { canonical: pageUrl },
  openGraph: {
    type: 'website', url: pageUrl, siteName: 'Podium', locale: 'en_US', title, description,
    images: [{ url: img('social-preview.png'), width: 1280, height: 640, alt: 'Podium presenter view' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [img('social-preview.png')] },
  icons: { icon: img('icon.png'), apple: img('icon.png') },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Podium',
  alternateName: 'Podium Beamer presenter',
  description,
  url: pageUrl,
  downloadUrl: latest,
  softwareVersion: version,
  applicationCategory: 'PresentationApplication',
  operatingSystem: 'macOS 11 or later, Windows 10 or later, Linux',
  license: 'https://opensource.org/licenses/MIT',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  image: new URL(img('screenshot.png'), origin).href,
  screenshot: new URL(img('screenshot.png'), origin).href,
  codeRepository: repo,
  author: { '@type': 'Person', name: 'László Ákos Kun', url: new URL(portfolio, origin).href, sameAs: ['https://github.com/Laxi03', 'https://orcid.org/0009-0005-7903-3810'] },
};

/* Icons: 24px, 1.75 stroke, drawn as paths. */
const icons = {
  timer: <><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5M12 2.5V5"/></>,
  next: <><rect x="2.5" y="5" width="11" height="8" rx="1.5"/><rect x="15.5" y="8" width="6" height="5" rx="1"/><path d="M5 17h6M5 20h9"/></>,
  notes: <><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 15.5h7M9 19h4"/></>,
  display: <><rect x="2.5" y="4" width="19" height="12.5" rx="1.5"/><path d="M8.5 20.5h7M12 16.5v4"/></>,
  overlay: <><rect x="3" y="3" width="13" height="13" rx="1.5"/><rect x="8" y="8" width="13" height="13" rx="1.5"/></>,
  lock: <><rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></>,
  apple: <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8C6.9 7.3 5 8.6 5 11.6c0 1.9.7 3.9 1.6 5.2.8 1.1 1.4 2.1 2.5 2 1-.04 1.4-.6 2.6-.6s1.5.6 2.6.6c1.1-.02 1.7-1 2.4-2 .8-1.1 1.1-2.2 1.1-2.3-.03 0-2.4-.9-2.4-3.9zM14.3 5.6c.6-.7 1-1.7.9-2.6-.8.03-1.8.6-2.4 1.3-.5.6-1 1.6-.9 2.5.9.07 1.8-.5 2.4-1.2z"/>,
  window: <><rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 8.5h19M6 6.3h.01M8.5 6.3h.01"/></>,
  tex: <><path d="M4 6h7M7.5 6v12M11 12h6M14 12v6"/><path d="M16 4l4 6M20 4l-4 6"/></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6"/>,
  github: <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.2-1.2-3.2-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.6 1 2.6 0 3.7-2.3 4.5-4.4 4.7.3.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"/>,
};
function Icon({ name, fill = false }) {
  return <svg className="pd-ico" viewBox="0 0 24 24" aria-hidden="true" fill={fill ? 'currentColor' : 'none'}
    stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

const features = [
  ['timer', 'A timer that helps', 'Set the length of your talk. A thin progress line fills up, turns amber near the end and red when you run over.'],
  ['next', 'Current and next slide', 'See exactly what comes next. The preview knows Beamer overlays, so a new bullet never surprises you.'],
  ['notes', 'Notes from the PDF', 'Write \\note{} as always. Podium reads the notes straight from the PDF, and no extra file is needed.'],
  ['display', 'Projector handled', 'Press ⌘↩ (Ctrl+Enter on Windows and Linux) and the slides go full screen on the external display. Your view stays on the laptop, and nothing goes to sleep.'],
  ['overlay', 'Works with what you have', 'Any PDF works as slides. Podium also reads pdfpc notes and Beamer notes-on-second-screen PDFs.'],
  ['lock', 'Private and offline', 'No account, no upload, no tracking. The desktop apps run without an internet connection.'],
];

const faqs = [
  ['Is Podium free?', 'Yes. Podium is open source under the MIT license, with no account, subscription or tracking.'],
  ['Do I need to install the LaTeX package?', 'podium is on CTAN, so TeX Live and MiKTeX include it after an update. On Overleaf, upload podium.sty to the project (or start from the Beamer template) until Overleaf\u2019s yearly TeX Live update includes it.'],
  ['Does it work on Windows and Linux?', 'Yes. There is a native app for each: an installer for Windows (x64 and ARM) and an AppImage or .deb for Linux. If you cannot install anything, Podium.html runs in Chrome or Edge.'],
  ['How is it different from pdfpc or Pympress?', 'Podium is a modern, easy-to-install app on macOS, Windows and Linux. Its notes stay invisible in every PDF viewer, so one PDF serves for presenting and for handing in.'],
  ['Why do I get a warning on first launch?', 'The apps are not signed with a paid certificate yet. On a Mac, open Podium once, then choose Open Anyway in System Settings → Privacy & Security. On Windows, if SmartScreen appears, click More info → Run anyway.'],
];

const keys = [['⌘', '↩'], ['→'], ['B'], ['T'], ['esc']];
const keyText = ['Start the show', 'Next slide, or use a clicker', 'Black screen', 'Pause the timer', 'End the show'];

export default function PodiumPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <a className="pd-skip" href="#content">Skip to content</a>

    <header className="pd-nav">
      <div className="pd-wrap pd-nav-inner">
        <a className="pd-brand" href="#top"><img src={img('icon.png')} alt="" width={28} height={28}/>Podium</a>
        <nav aria-label="Podium">
          <a href="#features">Features</a>
          <a href="#notes">Notes</a>
          <a href="#download">Download</a>
          <a href="#faq">FAQ</a>
          <a className="pd-gh" href={repo} aria-label="Podium on GitHub"><Icon name="github" fill/></a>
        </nav>
      </div>
    </header>

    <main id="content">
      <section className="pd-hero" id="top">
        <div className="pd-glow" aria-hidden="true"></div>
        <div className="pd-wrap pd-hero-inner">
          <img className="pd-hero-icon" src={img('icon.png')} alt="" width={112} height={112}/>
          <p className="pd-pill">Free and open source · Version {version}</p>
          <h1>Present Beamer<br/>like a pro.</h1>
          <p className="pd-lead">A presenter view for LaTeX Beamer PDFs. Your timer, the next slide and your speaker notes on the laptop. Only the slide goes to the projector.</p>
          <div className="pd-cta">
            <a className="pd-btn pd-btn-primary" href={download('Podium-' + version + '-arm64.dmg')}><Icon name="apple" fill/>Download for Mac</a>
            <a className="pd-btn pd-btn-ghost" href="#download">Windows &amp; Linux</a>
          </div>
          <p className="pd-meta">macOS · <a href={download('Podium-Setup-' + version + '-x64.exe')}>Windows</a> · <a href="#download">Linux</a> · <a href={repo}>Source on GitHub</a></p>
        </div>
        <div className="pd-wrap">
          <figure className="pd-window">
            <div className="pd-window-bar" aria-hidden="true"><i></i><i></i><i></i><span>Podium</span></div>
            <img src={img('screenshot.png')} width={2160} height={1350}
              alt="Podium presenter view: a large timer, the current slide, the next slide and speaker notes"/>
          </figure>
        </div>
      </section>

      <section className="pd-strip" aria-label="Compatible with">
        <div className="pd-wrap pd-strip-inner">
          <span>Works with</span>
          <b>pdfLaTeX</b><b>LuaLaTeX</b><b>XeLaTeX</b><b>Overleaf</b><b>Typst</b><b>pdfpc notes</b>
        </div>
      </section>

      <section className="pd-section" id="features" aria-labelledby="features-title">
        <div className="pd-wrap">
          <p className="pd-eyebrow">Features</p>
          <h2 id="features-title">Everything a talk needs.<br/><span>Nothing it doesn’t.</span></h2>
          <div className="pd-grid">
            {features.map(([icon, name, text]) => <article className="pd-card" key={name}>
              <div className="pd-card-ico"><Icon name={icon}/></div>
              <h3>{name}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="pd-section pd-alt" id="notes" aria-labelledby="notes-title">
        <div className="pd-wrap">
          <p className="pd-eyebrow">Speaker notes</p>
          <h2 id="notes-title">One PDF. Two views.</h2>
          <p className="pd-sub">With <code>podium.sty</code>, your notes are stored invisibly inside the PDF. Hand in the same file you present. The package is on <a className="pd-inline" href="https://ctan.org/pkg/podium">CTAN</a>, so it comes with TeX Live and MiKTeX.</p>
          <div className="pd-compare">
            <figure>
              <img src={img('slide.png')} width={1200} height={673} alt="The slide in an ordinary PDF viewer, with no notes visible"/>
              <figcaption><b>In any PDF viewer</b> Clean slides. No icons, no extra pages.</figcaption>
            </figure>
            <figure>
              <img src={img('notes.png')} width={1024} height={432} alt="The same slide's notes in Podium's presenter view"/>
              <figcaption><b>In Podium</b> Your notes, right next to the slide.</figcaption>
            </figure>
          </div>
          <div className="pd-code-row">
            <pre className="pd-code" aria-label="Example LaTeX source"><code>
<span className="k">\documentclass</span>{'{beamer}\n'}
<span className="k">\usepackage</span>{'{'}<span className="s">podium</span>{'}\n\n'}
<span className="k">\begin</span>{'{frame}{Results}\n  ...\n  '}
<span className="k">\note</span>{'{Mention the '}<span className="s">**sample size**</span>{' first.}\n  '}
<span className="k">\note</span><span className="c">[item]</span>{'{Then the main finding}\n  '}
<span className="k">\note</span><span className="c">{'<2>'}</span>{'{Only on overlay step 2}\n'}
<span className="k">\end</span>{'{frame}'}
            </code></pre>
            <ol className="pd-steps">
              <li><b>Add one line</b><span><code>\usepackage{'{podium}'}</code>. It ships with TeX Live and MiKTeX via CTAN.</span></li>
              <li><b>Compile as usual</b><span>pdfLaTeX, LuaLaTeX, XeLaTeX or Overleaf.</span></li>
              <li><b>Open in Podium</b><span>Press ⌘↩ and start talking.</span></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="pd-section" aria-labelledby="keys-title">
        <div className="pd-wrap">
          <p className="pd-eyebrow">Keyboard</p>
          <h2 id="keys-title">Five keys. That’s it.</h2>
          <div className="pd-keys">
            {keys.map((combo, i) => <div className="pd-key" key={keyText[i]}>
              <div>{combo.map(k => <kbd key={k}>{k}</kbd>)}</div><p>{keyText[i]}</p>
            </div>)}
          </div>
        </div>
      </section>

      <section className="pd-section pd-alt" id="download" aria-labelledby="download-title">
        <div className="pd-wrap">
          <p className="pd-eyebrow">Download</p>
          <h2 id="download-title">Free on every platform.</h2>
          <div className="pd-dl">
            <article className="pd-dl-card pd-dl-main">
              <div className="pd-card-ico"><Icon name="apple" fill/></div>
              <h3>Mac</h3>
              <p>macOS 11 Big Sur or later. Opens PDFs from Finder, with ⌘O or by dragging onto the Dock icon.</p>
              <div className="pd-dl-links">
                <a className="pd-btn pd-btn-primary" href={download('Podium-' + version + '-arm64.dmg')}>Apple Silicon</a>
                <a className="pd-btn pd-btn-ghost" href={download('Podium-' + version + '-x64.dmg')}>Intel</a>
              </div>
              <p className="pd-fine">First launch: open it once, then System Settings → Privacy &amp; Security → Open Anyway.</p>
            </article>
            <article className="pd-dl-card">
              <div className="pd-card-ico"><Icon name="window"/></div>
              <h3>Windows</h3>
              <p>Windows 10 or 11. Installer with Start menu shortcut and Open with → Podium for PDFs.</p>
              <div className="pd-dl-links">
                <a className="pd-btn pd-btn-ghost" href={download('Podium-Setup-' + version + '-x64.exe')}>x64</a>
                <a className="pd-btn pd-btn-ghost" href={download('Podium-Setup-' + version + '-arm64.exe')}>ARM</a>
              </div>
              <p className="pd-fine">If SmartScreen appears: More info → Run anyway.</p>
            </article>
            <article className="pd-dl-card">
              <div className="pd-card-ico"><Icon name="display"/></div>
              <h3>Linux</h3>
              <p>An AppImage for any distribution, or a .deb package for Debian and Ubuntu.</p>
              <div className="pd-dl-links">
                <a className="pd-btn pd-btn-ghost" href={download('Podium-' + version + '-x86_64.AppImage')}>AppImage</a>
                <a className="pd-btn pd-btn-ghost" href={download('Podium-' + version + '-amd64.deb')}>.deb</a>
              </div>
            </article>
          </div>
          <div className="pd-dl-extra">
            <a href={download('Podium.html')}><b>No install?</b> Podium.html runs in Chrome or Edge on any computer.</a>
            <a href={download('Podium-Beamer-template.zip')}><b>LaTeX</b> podium.sty and a clean Beamer template, ready for Overleaf.</a>
          </div>
        </div>
      </section>

      <section className="pd-section" id="faq" aria-labelledby="faq-title">
        <div className="pd-wrap pd-narrow">
          <p className="pd-eyebrow">FAQ</p>
          <h2 id="faq-title">Questions</h2>
          <div className="pd-faq">
            {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="pd-final">
        <div className="pd-wrap pd-final-inner">
          <img src={img('icon.png')} alt="" width={72} height={72}/>
          <h2>Your next talk, on Podium.</h2>
          <div className="pd-cta">
            <a className="pd-btn pd-btn-primary" href={download('Podium-' + version + '-arm64.dmg')}><Icon name="apple" fill/>Download for Mac</a>
            <a className="pd-btn pd-btn-ghost" href={repo}><Icon name="github" fill/>Star on GitHub</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="pd-footer">
      <div className="pd-wrap pd-footer-inner">
        <span>Podium · MIT license · Made by <a href={portfolio}>László Ákos Kun</a></span>
        <span><a href={repo}>GitHub</a><a href={repo + '/issues'}>Report a bug</a><a href={latest}>Releases</a></span>
      </div>
    </footer>
  </>;
}
