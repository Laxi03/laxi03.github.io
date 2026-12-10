const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://laszloakoskun.hu';
const pageUrl = new URL(base + '/podium/', origin).href;
const repo = 'https://github.com/Laxi03/podium';
const latest = repo + '/releases/latest';
const version = '1.0.0';
const download = file => repo + '/releases/download/v' + version + '/' + file;

const title = 'Podium: presenter view for LaTeX Beamer PDFs on Mac and Windows';
const description = 'Free, open-source presenter view for LaTeX Beamer: a timer, the current and next slide, and speaker notes hidden inside the PDF. A native macOS app and a browser version for Windows and Linux. A modern alternative to pdfpc and Pympress.';

export const metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  keywords: ['Beamer presenter view', 'LaTeX presentation', 'speaker notes', 'pdfpc alternative', 'Pympress alternative', 'PDF presenter macOS', 'Beamer notes', 'Overleaf presentation', 'presenter console', 'PDF presentation timer'],
  authors: [{ name: 'László Ákos Kun', url: new URL(base + '/en/', origin).href }],
  alternates: { canonical: pageUrl },
  openGraph: {
    type: 'website', url: pageUrl, siteName: 'László Ákos Kun', locale: 'en_US', title, description,
    images: [{ url: base + '/podium/social-preview.png', width: 1280, height: 640, alt: 'Podium presenter view' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [base + '/podium/social-preview.png'] },
  icons: { icon: base + '/podium/icon.png', apple: base + '/podium/icon.png' },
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
  operatingSystem: 'macOS 11 or later, Windows, Linux',
  license: 'https://opensource.org/licenses/MIT',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  image: new URL(base + '/podium/screenshot.png', origin).href,
  screenshot: new URL(base + '/podium/screenshot.png', origin).href,
  codeRepository: repo,
  author: { '@type': 'Person', name: 'László Ákos Kun', url: new URL(base + '/en/', origin).href, sameAs: ['https://github.com/Laxi03', 'https://orcid.org/0009-0005-7903-3810'] },
};

const features = [
  ['A timer that helps', 'Set the length of your talk. A progress line fills up, turns amber near the end and red when you run over. Click to switch between elapsed and remaining time.'],
  ['Current and next slide', 'The next-slide preview understands Beamer overlays, so you always know whether the next click reveals a bullet or a new frame.'],
  ['Notes inside the PDF', 'With podium.sty, your \\note{} text is stored invisibly in the PDF. It looks clean in every viewer, so you can hand in the same file you present.'],
  ['Projector handled for you', 'On a Mac, ⌘↩ sends the slides full screen to the external display and keeps both displays awake. Your view stays on the laptop.'],
  ['Works with what you have', 'Any PDF works as slides. Podium also reads pdfpc notes and Beamer notes-on-second-screen PDFs.'],
  ['Private and offline', 'No account, no upload, no tracking. The Mac app works without an internet connection.'],
];

const faqs = [
  ['Is Podium free?', 'Yes. Podium is open source under the MIT license.'],
  ['Does it work with Overleaf?', 'Yes. Upload podium.sty (or the ready-made Beamer template) to your Overleaf project, write \\note{...} as usual, download the PDF and open it in Podium.'],
  ['Does it work on Windows?', 'Yes. Download Podium.html and open it in Chrome or Edge. It needs no installation, and it puts the slides on the second screen for you.'],
  ['How is it different from pdfpc or Pympress?', 'Podium is a native, modern-looking Mac app with a one-file browser version for Windows and Linux, and its notes stay invisible in every PDF viewer, so one PDF serves for both presenting and handing in.'],
  ['Why does macOS warn me on first launch?', 'The app is not notarized by Apple yet. Open it once, then choose Open Anyway in System Settings → Privacy & Security.'],
];

export default function PodiumPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <a className="skip" href="#content">Skip to content</a>
    <header className="site-header">
      <div className="wrap pd-header">
        <a className="brand" href={base + '/en/'}><span className="brand-mark" aria-hidden="true">K</span>László Á. Kun</a>
        <nav className="main-nav" aria-label="Podium">
          <a href="#features">Features</a>
          <a href="#notes">Speaker notes</a>
          <a href="#faq">FAQ</a>
          <a href={repo}>GitHub</a>
        </nav>
      </div>
    </header>
    <main id="content">
      <section className="pd-hero">
        <div className="wrap pd-hero-grid">
          <div>
            <img className="pd-icon" src={base + '/podium/icon.png'} alt="" width={96} height={96}/>
            <h1>Podium</h1>
            <p className="pd-lead">A presenter view for LaTeX Beamer PDFs. Large timer, current and next slide, and your speaker notes on the laptop, while only the slide goes to the projector.</p>
            <div className="hero-actions">
              <a className="action primary" href={download('Podium-' + version + '-arm64.dmg')}>Download for Mac</a>
              <a className="action secondary" href={download('Podium.html')}>Windows &amp; Linux</a>
              <a className="text-link" href={repo}>Source on GitHub</a>
            </div>
            <p className="pd-small">Version {version} · free and open source (MIT) · <a className="text-link" href={download('Podium-' + version + '-x64.dmg')}>Intel Mac</a> · <a className="text-link" href={latest}>all downloads</a></p>
          </div>
        </div>
        <div className="wrap">
          <img className="pd-shot" src={base + '/podium/screenshot.png'} width={2160} height={1350}
            alt="Podium presenter view with a large timer, the current slide, the next slide and speaker notes"/>
        </div>
      </section>

      <section id="features" className="section section-tinted" aria-labelledby="features-title">
        <div className="wrap section-grid">
          <div className="section-intro"><h2 id="features-title">Features</h2></div>
          <div className="section-body pd-features">
            {features.map(([name, text]) => <article className="project" key={name}><h3>{name}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="notes" className="section" aria-labelledby="notes-title">
        <div className="wrap section-grid">
          <div className="section-intro"><h2 id="notes-title">Speaker notes</h2></div>
          <div className="section-body">
            <p className="section-description">Put <code>podium.sty</code> next to your <code>.tex</code> file and keep writing <code>\note</code> as you always did. Nothing is drawn in the PDF, and Podium shows the notes next to your slides. It works with pdfLaTeX, LuaLaTeX and XeLaTeX.</p>
            <pre className="pd-code"><code>{`\\documentclass{beamer}
\\usepackage{podium}

\\begin{frame}{Results}
  ...
  \\note{Mention the **sample size** first.}
  \\note[item]{Then the main finding}
  \\note<2>{Only on the second overlay step}
\\end{frame}`}</code></pre>
            <div className="link-row">
              <a className="document-button" href={download('podium.sty')}>Download podium.sty</a>
              <a className="text-link" href={download('Podium-Beamer-template.zip')}>Beamer template for Overleaf</a>
              <a className="text-link" href={repo + '/blob/main/latex/README.md'}>LaTeX guide</a>
            </div>
          </div>
        </div>
      </section>

      <section id="keys" className="section section-tinted" aria-labelledby="keys-title">
        <div className="wrap section-grid">
          <div className="section-intro"><h2 id="keys-title">Keys</h2></div>
          <div className="section-body">
            <dl className="pd-keys">
              {[['⌘↩ or F5', 'start or end the show'], ['→ ← space', 'next and previous, works with clickers'], ['B', 'black screen'], ['T', 'pause or resume the timer'], ['esc', 'end the show'], ['⌘O', 'open a PDF']].map(([key, text]) =>
                <div className="course" key={key}><dt>{key}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section id="faq" className="section" aria-labelledby="faq-title">
        <div className="wrap section-grid">
          <div className="section-intro"><h2 id="faq-title">FAQ</h2></div>
          <div className="section-body entries">
            {faqs.map(([q, a]) => <article className="entry" key={q}><h3>{q}</h3><p>{a}</p></article>)}
          </div>
        </div>
      </section>
    </main>
    <footer><div className="wrap footer-inner">
      <div><strong>Podium</strong><span>by László Ákos Kun</span></div>
      <a href={base + '/en/'}>Portfolio</a>
    </div></footer>
  </>;
}
