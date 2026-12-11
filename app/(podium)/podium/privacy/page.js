export const metadata = {
  title: 'Podium privacy policy',
  description: 'Podium collects no data. It works offline, has no account and sends nothing anywhere.',
  alternates: { canonical: 'https://laszloakoskun.hu/podium/privacy/' },
};

export default function PodiumPrivacy() {
  return <>
    <header className="pd-nav">
      <div className="pd-wrap pd-nav-inner">
        <a className="pd-brand" href="/podium/"><img src="/podium/icon.png" alt="" width={28} height={28}/>Podium</a>
      </div>
    </header>
    <main id="content">
      <section className="pd-section">
        <div className="pd-wrap pd-narrow pd-legal">
          <p className="pd-eyebrow">Privacy policy</p>
          <h2>Podium collects no data.</h2>
          <p>Last updated: 11 December 2026</p>
          <p>Podium is a presenter view for PDF slides, available for macOS (including the Mac App Store), Windows, Linux and as a web page. It is made by László Ákos Kun.</p>
          <h3>What Podium does with your files</h3>
          <p>Podium opens only the PDF files you choose. It reads them on your own computer to show the slides and your speaker notes. Your files are never uploaded, copied or sent anywhere.</p>
          <h3>What Podium collects</h3>
          <p>Nothing. Podium has no account, no analytics, no advertising, no tracking and no crash reporting. The desktop apps make no network connections. The only things Podium stores are your own settings, such as the talk length and the notes font size, and they stay on your computer.</p>
          <h3>Third parties</h3>
          <p>Podium shares no information with anyone, because it has none to share. If you download Podium from the Mac App Store, Apple's own privacy policy covers the download and purchase process.</p>
          <h3>Contact</h3>
          <p>Questions about this policy: <a href="mailto:laszloakoskun@gmail.com">laszloakoskun@gmail.com</a>, or open an issue on <a href="https://github.com/Laxi03/podium/issues">GitHub</a>.</p>
        </div>
      </section>
    </main>
    <footer className="pd-footer">
      <div className="pd-wrap pd-footer-inner">
        <span>Podium · MIT license · Made by <a href="/en/">László Ákos Kun</a></span>
        <span><a href="/podium/">Podium home</a><a href="https://github.com/Laxi03/podium">GitHub</a></span>
      </div>
    </footer>
  </>;
}
