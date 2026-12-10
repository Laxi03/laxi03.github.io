import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { awards, contact, courses, education, engineering, milestones, papers, profiles } from './records';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const privateDraft = process.env.PORTFOLIO_LOCAL_DOCUMENTS === '1';

const copy = {
  en: {
    name: 'László Ákos Kun', shortName: 'László Á. Kun', skip: 'Skip to content',
    nav: ['Publications', 'Awards', 'Projects', 'Teaching', 'Education', 'International', 'Contact'],
    intro: 'I work on electric-drive control and engineering education at the Budapest University of Technology and Economics.',
    jump: 'Explore my research', pubJump: 'Browse publications',
    researchAreas: 'Research areas',
    areas: [
      ['Electric drives', 'Motor simulation, speed control, and reinforcement learning.'],
      ['Engineering education', 'Adaptive assessment, academic mobility, and student success.'],
    ],
    publications: 'Publications', research: 'Engineering projects', awards: 'Awards & student research',
    awardsNote: 'TDK is the student research conference of Hungarian universities; the national round is the OTDK.',
    highlights: n => [[n.papers, 'conference papers'], [n.awards, 'student research awards'], ['1st', 'place, BME TTK TDK 2024'], ['5', 'semesters of teaching']],
    highlightsLabel: 'Highlights', contactTitle: 'Contact', contactText: 'For research collaboration, teaching or speaking, write to me or connect on any of the profiles below.',
    email: 'Email', cv: 'Download CV', figure: 'Figure from the work',
    teaching: 'Teaching', international: 'International projects', study: 'Education',
    thesis: 'Supervisor', paper: 'Paper PDF', proceedings: 'Proceedings', proceedingsSite: 'Proceedings portal',
    accepted: 'Accepted for publication', official: 'Official record', manuscript: 'Author manuscript PDF',
    project: 'Project record', course: 'Course page',
    about: 'About me',
    aboutText: 'In my spare time, I enjoy building things and taking on DIY projects. I’m particularly interested in building electrical design and how electrical systems can meet the everyday needs of the people who use a building. I also enjoy travelling and exploring new places.',
    languagesTitle: 'Languages',
    languages: [['Hungarian', 'native'], ['English', 'C2'], ['Spanish', 'C1'], ['German', 'B2']],
    footer: 'Academic portfolio', top: 'Back to top',
    bmeTeaching: 'Budapest University of Technology and Economics',
    bridging: 'Bridging courses', electives: 'Honours and elective courses',
    teachingText: 'I have taught mathematics at BME since 2024, and autumn 2026 marks my fifth semester of teaching. I lead mathematics tutorials and have also taught bridging, honours and elective courses. I contributed to the G1, G2 and G3 lecture notes.',
    corvinus: 'Corvinus University of Budapest',
    businessTeaching: 'I teach Mathematics for Business in English, starting in September 2026.',
  },
  hu: {
    name: 'Kun László Ákos', shortName: 'Kun László Ákos', skip: 'Ugrás a tartalomra',
    nav: ['Publikációk', 'Díjak', 'Projektek', 'Oktatás', 'Tanulmányok', 'Nemzetközi', 'Kapcsolat'],
    intro: 'Villamos hajtások szabályozásával és mérnökképzési kutatással foglalkozom a Budapesti Műszaki és Gazdaságtudományi Egyetemen.',
    jump: 'Kutatási munkáim', pubJump: 'Publikációk megtekintése',
    researchAreas: 'Kutatási területek',
    areas: [
      ['Villamos hajtások', 'Motorszimuláció, fordulatszám-szabályozás és megerősítéses tanulás.'],
      ['Mérnökképzés', 'Adaptív mérés, tanulmányi mobilitás és hallgatói eredményesség.'],
    ],
    publications: 'Publikációk', research: 'Mérnöki projektek', awards: 'Díjak és TDK',
    awardsNote: '',
    highlights: n => [[n.papers, 'konferenciacikk'], [n.awards, 'TDK- és OTDK-díj'], ['I.', 'helyezés, BME TTK TDK 2024'], ['5', 'félév oktatás']],
    highlightsLabel: 'Kiemelt eredmények', contactTitle: 'Kapcsolat', contactText: 'Kutatási együttműködés, oktatás vagy előadás ügyében írj nekem, vagy keress meg az alábbi profilokon.',
    email: 'E-mail', cv: 'Önéletrajz letöltése', figure: 'Ábra a munkából',
    teaching: 'Oktatás', international: 'Nemzetközi projektek', study: 'Tanulmányok',
    thesis: 'Témavezető', paper: 'Cikk PDF', proceedings: 'Konferenciakötet', proceedingsSite: 'Kiadvány oldala',
    accepted: 'Közlésre elfogadva', official: 'Hivatalos eredmény', manuscript: 'Szerzői kézirat PDF',
    project: 'A projekt oldala', course: 'Kurzusoldal',
    about: 'Rólam',
    aboutText: 'Szabadidőmben szeretek építeni és barkácsolni. Az épületvillamossági tervezésben különösen az érdekel, hogyan lehet egy épület elektromos rendszerét a mindennapi használathoz igazítani. Emellett szívesen utazom és fedezek fel új helyeket.',
    languagesTitle: 'Nyelvek',
    languages: [['Magyar', 'anyanyelv'], ['Angol', 'C2'], ['Spanyol', 'C1'], ['Német', 'B2']],
    footer: 'Akadémiai portfólió', top: 'Vissza az oldal tetejére',
    bmeTeaching: 'Budapesti Műszaki és Gazdaságtudományi Egyetem',
    bridging: 'Felzárkóztató tárgyak', electives: 'Tehetséggondozó és választható tárgyak',
    teachingText: '2024 óta oktatok matematikát a BME-n, a 2026-os őszi félévben már ötödik féléve. Matematika-gyakorlatokat vezetek, és felzárkóztató, tehetséggondozó, valamint választható tárgyakat is oktattam. Közreműködtem a G1, G2 és G3 előadásjegyzetek elkészítésében.',
    corvinus: 'Budapesti Corvinus Egyetem',
    businessTeaching: '2026 szeptemberétől angol nyelven oktatom a Mathematics for Business tárgyat.',
  },
};

const sections = ['publications', 'awards', 'research', 'teaching', 'education', 'international', 'contact'];

function Link({ href, children, className = '' }) {
  const isDocument = /\.pdf(?:[?#]|$)/i.test(href);
  return <a className={className} href={href} target={isDocument ? '_blank' : undefined}
    rel={isDocument ? 'noopener' : undefined}>{children}</a>;
}

function resolvePrivate(file) {
  return privateDraft && file && existsSync(join(process.cwd(), 'public', 'private-pdfs', file))
    ? base + '/private-pdfs/' + file : null;
}

const flags = {
  hu: <><rect width="18" height="4" fill="#ce2939"/><rect y="4" width="18" height="4" fill="#fff"/><rect y="8" width="18" height="4" fill="#477050"/></>,
  en: <><rect width="18" height="12" fill="#012169"/><path d="M0 0l18 12M18 0L0 12" stroke="#fff" strokeWidth="2.4"/><path d="M0 0l18 12M18 0L0 12" stroke="#c8102e" strokeWidth="1"/><path d="M9 0v12M0 6h18" stroke="#fff" strokeWidth="4"/><path d="M9 0v12M0 6h18" stroke="#c8102e" strokeWidth="2.2"/></>,
  es: <><rect width="18" height="12" fill="#aa151b"/><rect y="3" width="18" height="6" fill="#f1bf00"/></>,
};
const languageBadges = {
  hu: { code: 'HUN', name: { hu: 'Magyar', en: 'Hungarian' } },
  en: { code: 'ENG', name: { hu: 'Angol', en: 'English' } },
  es: { code: 'ESP', name: { hu: 'Spanyol', en: 'Spanish' } },
};

function LanguageBadge({ language, locale }) {
  const { code, name } = languageBadges[language];
  const label = name[locale];
  return <span className="award-badge language-badge" title={label}>
    <svg className="flag" viewBox="0 0 18 12" aria-hidden="true">{flags[language]}</svg>
    <abbr title={label}>{code}</abbr>
  </span>;
}

const cvHref = contact.cv && existsSync(join(process.cwd(), 'public', 'pdf', contact.cv)) ? base + '/pdf/' + contact.cv : null;
const highlightCounts = { papers: papers.length, awards: awards.length };

function DocumentLink({ doc, locale }) {
  const href = doc.public ? base + '/pdf/' + doc.file : resolvePrivate(doc.file);
  return href && <Link className="text-link" href={href}>{doc.label[locale]}</Link>;
}

function AwardBadge({ item, locale }) {
  const medal = item.award === 'first' || item.award === 'third';
  return <span className={'award-badge award-' + item.award}>
    <span aria-hidden="true" className={'award-icon ' + (medal ? 'award-trophy' : 'award-star')}></span>
    {item.result[locale]}
  </span>;
}

function Section({ id, title, highlight = false, children }) {
  return <section id={id} className={highlight ? 'section section-tinted' : 'section'} aria-labelledby={id + '-title'}>
    <div className="wrap section-grid">
      <div className="section-intro"><h2 id={id + '-title'}>{title}</h2></div>
      <div className="section-body">{children}</div>
    </div>
  </section>;
}

export function Portfolio({ locale }) {
  const strings = copy[locale];
  const alternate = locale === 'en' ? 'hu' : 'en';
  return <>
    <a className="skip" href="#content">{strings.skip}</a>
    <header className="site-header" id="top">
      <div className="wrap header-inner">
        <a className="brand" href={base + '/' + locale + '/'}><span className="brand-mark" aria-hidden="true">K</span>{strings.shortName}</a>
        <nav className="main-nav" aria-label={locale === 'hu' ? 'Főmenü' : 'Main navigation'}>
          {sections.map((section, index) => <a key={section} href={'#' + section}>{strings.nav[index]}</a>)}
        </nav>
        <nav className="locales" aria-label={locale === 'hu' ? 'Oldal nyelve' : 'Site language'}>
          {['hu', 'en'].map(code => <a key={code} href={base + '/' + code + '/'} lang={code} hrefLang={code}
            aria-current={code === locale ? 'page' : undefined}>{code.toUpperCase()}</a>)}
        </nav>
      </div>
    </header>
    <main id="content">
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <img className="hero-portrait" src={base + '/portrait.jpeg'} alt={strings.name} width={1254} height={1254}/>
            <h1>{strings.name}</h1>
            <p>{strings.intro}</p>
            <div className="hero-actions">
              <a className="action primary" href="#research">{strings.jump}</a>
              <a className="action secondary" href="#publications">{strings.pubJump}</a>
              {cvHref && <Link className="action secondary" href={cvHref}>{strings.cv}</Link>}
            </div>
          </div>
          <aside className="areas" aria-label={strings.researchAreas}>
            <div className="trace" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div className="areas-content">
              <h2>{strings.researchAreas}</h2>
              {strings.areas.map(([title, detail]) => <div className="area" key={title}>
                <span aria-hidden="true" className="area-mark"></span><div><h3>{title}</h3><p>{detail}</p></div>
              </div>)}
            </div>
          </aside>
        </div>
      </section>
      <div className="profiles">
        <div className="wrap profile-grid">
          {profiles.map(profile => <a key={profile.label} href={profile.href}>
            <span>{profile.label}</span>{profile.label !== profile.detail && <span>{profile.detail}</span>}
          </a>)}
        </div>
      </div>
      <section className="highlights" aria-label={strings.highlightsLabel}>
        <div className="wrap highlight-grid">
          {strings.highlights(highlightCounts).map(([value, label]) => <div className="highlight" key={label}>
            <strong>{value}</strong><span>{label}</span>
          </div>)}
        </div>
      </section>
      <Section id="publications" title={strings.publications}>
        <div className="entries">
          {papers.map(paper => {
            const pdf = paper.private ? resolvePrivate(paper.pdf) : base + '/pdf/' + paper.pdf;
            return <article className="entry publication" key={paper.title}>
              <div className="entry-meta">
                <span>{paper.venue}</span><LanguageBadge language="en" locale={locale}/>
                {paper.accepted && <span className="status">{strings.accepted}</span>}
              </div>
              <h3 lang="en">{paper.title}</h3>
              <p className="authors">{paper.authors}</p>
              <p>{paper.summary[locale]}</p>
              <div className="link-row">
                {pdf && <Link className="document-button" href={pdf}>{paper.accepted ? strings.manuscript : strings.paper}</Link>}
                <Link className="text-link" href={paper.proceedings}>{paper.accepted ? strings.proceedingsSite : strings.proceedings}</Link>
                {paper.doi && <Link className="text-link" href={'https://doi.org/' + paper.doi}>DOI</Link>}
              </div>
            </article>;
          })}
        </div>
      </Section>
      <Section id="awards" title={strings.awards} highlight>
        {strings.awardsNote && <p className="section-description">{strings.awardsNote}</p>}
        <div className="entries">
          {awards.map(item => <article className="entry result" key={item.venue + item.year + item.title.en}>
            <span className="year">{item.year}</span>
            <div>
              <div className="entry-meta"><span>{item.venue}</span><AwardBadge item={item} locale={locale}/><LanguageBadge language={item.language} locale={locale}/></div>
              <h3>{item.title[locale]}</h3>
              <p className="mentor">{strings.thesis} · {item.supervisor[locale]}</p>
              <div className="link-row">
                <Link className="text-link" href={item.pdf ? base + '/pdf/' + item.pdf : item.href}>{strings.official}</Link>
                {item.docs?.map(doc => <DocumentLink key={doc.file} doc={doc} locale={locale}/>)}
              </div>
            </div>
          </article>)}
        </div>
      </Section>
      <Section id="research" title={strings.research}>
        <div className="project-grid">
          {engineering.map(project => <article className="project" key={project.tag.en}>
            {project.image && <img className={'project-figure' + (project.image.cover ? ' cover' : '')} src={base + '/img/' + project.image.file} alt={project.image.alt[locale]} loading="lazy" width={960} height={480}/>}
            <div className="entry-meta"><span>{project.tag[locale]}</span><LanguageBadge language={project.language} locale={locale}/></div>
            <h3>{project.title[locale]}</h3>
            <p>{project.text[locale]}</p>
            {project.supervisor && <p className="mentor">{strings.thesis} · {project.supervisor[locale]}</p>}
            <div className="link-row">
              {project.docs.map(doc => <DocumentLink key={doc.file} doc={doc} locale={locale}/>)}
              {project.links?.map(link => <Link key={link.label.en} className="text-link" href={link.path ? base + link.path : link.href}>{link.label[locale]}</Link>)}
            </div>
          </article>)}
        </div>
      </Section>
      <Section id="teaching" title={strings.teaching} highlight>
        <section className="teaching-institution" aria-labelledby="bme-teaching">
          <h3 id="bme-teaching" className="teaching-heading">{strings.bmeTeaching}</h3>
          <p className="section-description">{strings.teachingText}</p>
          <div className="course-grid">
            {courses.map(course => <article className="course" key={course.code}>
              <h4>{locale === 'hu' ? 'Matematika' : 'Mathematics'}{' '}{course.code}</h4>
              <div className="link-row">
                <Link className="text-link" href={course.href}>{strings.course}</Link>
              </div>
            </article>)}
          </div>
          <div className="course-lists">
            {[strings.bridging, strings.electives].map(label => (
              <Link key={label} className="course course-category text-link" href="https://szilagyi-math.hu/">{label}</Link>
            ))}
          </div>
        </section>
        <section className="teaching-institution" aria-labelledby="corvinus-teaching">
          <h3 id="corvinus-teaching" className="teaching-heading">{strings.corvinus}</h3>
          <div className="course">
            <h4>Mathematics for Business</h4>
            <p className="link-row">{strings.businessTeaching}</p>
          </div>
        </section>
      </Section>
      <Section id="education" title={strings.study}>
        <div className="entries education-records">
          {education.map(item => <article className="entry publication" key={item.title.en}>
            <div className="entry-meta">{item.period[locale]} · {item.institution[locale]}</div>
            <h3>{item.title[locale]}</h3>
            {item.details && <p>{item.details[locale]}</p>}
          </article>)}
        </div>
      </Section>
      <Section id="international" title={strings.international} highlight>
        <div className="entries">
          {milestones.map(item => <article className="entry result" key={item.label.en}>
            <span className="year">{item.year}</span>
            <div>
              <div className="entry-meta">
                {item.languages.map(language => <LanguageBadge key={language} language={language} locale={locale}/>)}
              </div>
              <h3>{item.label[locale]}</h3>
              <p>{item.text[locale]}</p>
              <div className="link-row">
                {item.href && <Link className="text-link" href={item.href}>{strings.project}</Link>}
                {item.docs?.map(doc => <DocumentLink key={doc.file} doc={doc} locale={locale}/>)}
              </div>
            </div>
          </article>)}
        </div>
      </Section>
      <Section id="about" title={strings.about}>
        <p className="section-description">{strings.aboutText}</p>
        <h3 className="teaching-heading">{strings.languagesTitle}</h3>
        <dl className="about-languages">
          {strings.languages.map(([language, level]) => (
            <div className="course" key={language}>
              <dt>{language}</dt>
              <dd>{level}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="contact" title={strings.contactTitle} highlight>
        <p className="section-description">{strings.contactText}</p>
        <div className="contact-actions">
          {contact.email && <a className="action primary" href={'mailto:' + contact.email}>{strings.email} · {contact.email}</a>}
          {cvHref && <Link className="action secondary" href={cvHref}>{strings.cv}</Link>}
        </div>
        <div className="contact-grid">
          {profiles.map(profile => <a className="course contact-card" key={profile.label} href={profile.href}>
            <span>{profile.label}</span><span>{profile.detail}</span>
          </a>)}
        </div>
      </Section>
    </main>
    <footer><div className="wrap footer-inner">
      <div><strong>{strings.name}</strong><span>{strings.footer}</span></div>
      <a href="#top">{strings.top}</a>
    </div></footer>
  </>;
}

const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://laszloakoskun.hu');
const localizedUrl = locale => new URL(base + '/' + locale + '/', metadataBase);

export function metadataFor(locale) {
  const title = copy[locale].name + ' · ' + copy[locale].footer;
  const description = copy[locale].intro;
  const canonical = localizedUrl(locale);

  return {
    metadataBase,
    title,
    description,
    alternates: {
      canonical,
      languages: { en: localizedUrl('en'), hu: localizedUrl('hu'), 'x-default': localizedUrl('en') },
    },
    openGraph: { title, description, locale: locale === 'hu' ? 'hu_HU' : 'en_US', url: canonical },
  };
}
