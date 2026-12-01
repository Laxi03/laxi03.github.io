import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { additionalDocuments, awards, courses, education, engineering, milestones, papers, profiles, supplementaryCourses } from './records';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const privateDraft = process.env.PORTFOLIO_LOCAL_DOCUMENTS === '1';

const copy = {
  en: {
    name: 'László Ákos Kun', shortName: 'László Á. Kun', skip: 'Skip to content',
    nav: ['Publications', 'Research', 'Awards', 'Teaching'],
    intro: 'I work on electric-drive control and engineering education at the Budapest University of Technology and Economics.',
    jump: 'Explore my research', pubJump: 'Browse publications',
    researchAreas: 'Research areas',
    areas: [
      ['Electric drives', 'Motor simulation, speed control, and reinforcement learning.'],
      ['Engineering education', 'Adaptive assessment, academic mobility, and student success.'],
    ],
    publications: 'Publications', research: 'Engineering projects', awards: 'Awards & TDK',
    teaching: 'Teaching', international: 'International work & education', study: 'Education', archive: 'Research documents',
    thesis: 'Supervisor', paper: 'Paper PDF', proceedings: 'Proceedings', proceedingsSite: 'Proceedings portal',
    accepted: 'Accepted for publication', official: 'Official record', manuscript: 'Author manuscript PDF',
    project: 'Project record', course: 'Course page', notes: 'Lecture notes PDF',
    footer: 'Academic portfolio', top: 'Back to top',
    bmeTeaching: 'BME · Mathematics',
    teachingText: 'I have taught mathematics at BME since 2024. The autumn 2026 semester is my fifth. I teach G1, G2 and G3 practical classes and have taught the bridging and honours courses listed below. I co-authored the G1 and G2 lecture notes with Tibor Sándor, reviewed by Brigitta Szilágyi.',
    corvinus: 'Corvinus University of Budapest',
    businessTeaching: 'I teach Mathematics for Business in English, starting in September 2026.',
  },
  hu: {
    name: 'Kun László Ákos', shortName: 'Kun László Ákos', skip: 'Ugrás a tartalomra',
    nav: ['Publikációk', 'Kutatás', 'Díjak', 'Oktatás'],
    intro: 'Villamos hajtások szabályozásával és mérnökképzési kutatással foglalkozom a Budapesti Műszaki és Gazdaságtudományi Egyetemen.',
    jump: 'Kutatási munkáim', pubJump: 'Publikációk megtekintése',
    researchAreas: 'Kutatási területek',
    areas: [
      ['Villamos hajtások', 'Motorszimuláció, fordulatszám-szabályozás és megerősítéses tanulás.'],
      ['Mérnökképzés', 'Adaptív mérés, tanulmányi mobilitás és hallgatói eredményesség.'],
    ],
    publications: 'Publikációk', research: 'Mérnöki projektek', awards: 'Díjak és TDK',
    teaching: 'Oktatás', international: 'Nemzetközi projektek és tanulmányok', study: 'Tanulmányok', archive: 'Kutatási dokumentumok',
    thesis: 'Témavezető', paper: 'Cikk PDF', proceedings: 'Konferenciakötet', proceedingsSite: 'Kiadvány oldala',
    accepted: 'Közlésre elfogadva', official: 'Hivatalos eredmény', manuscript: 'Szerzői kézirat PDF',
    project: 'A projekt oldala', course: 'Kurzusoldal', notes: 'Jegyzet PDF',
    footer: 'Akadémiai portfólió', top: 'Vissza az oldal tetejére',
    bmeTeaching: 'BME · Matematika',
    teachingText: '2024 óta oktatok matematikát a BME-n. A 2026-os őszi félév az ötödik oktatói félévem. Matematika G1, G2 és G3 gyakorlatokat tartok, és az alább felsorolt felzárkóztató és tehetséggondozó tárgyakat is oktattam. A G1 és G2 előadásjegyzetet Sándor Tiborral közösen készítettem, Szilágyi Brigitta lektorálásával.',
    corvinus: 'Budapesti Corvinus Egyetem',
    businessTeaching: '2026 szeptemberétől angol nyelven oktatom a Mathematics for Business tárgyat.',
  },
};

const sections = ['publications', 'research', 'awards', 'teaching'];
const nameFormat = { en: 'Nándor Szécsényi', hu: 'Szécsényi Nándor' };

function Link({ href, children, className = '' }) {
  const isDocument = /\.pdf(?:[?#]|$)/i.test(href);
  return <a className={className} href={href} target={isDocument ? '_blank' : undefined}
    rel={isDocument ? 'noopener' : undefined}>{children}</a>;
}

function resolvePrivate(file) {
  return privateDraft && file && existsSync(join(process.cwd(), 'public', 'private-pdfs', file))
    ? base + '/private-pdfs/' + file : null;
}

function DocumentLink({ doc, locale }) {
  const local = resolvePrivate(doc.file);
  return local && <Link className="text-link" href={local}>{doc.label[locale]}</Link>;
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
            <h1>{strings.name}</h1>
            <p>{strings.intro}</p>
            <div className="hero-actions">
              <a className="action primary" href="#research">{strings.jump}</a>
              <a className="action secondary" href="#publications">{strings.pubJump}</a>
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
      <Section id="publications" title={strings.publications}>
        <div className="entries">
          {papers.map(paper => {
            const pdf = paper.private ? resolvePrivate(paper.pdf) : base + '/pdf/' + paper.pdf;
            return <article className="entry publication" key={paper.title}>
              <div className="entry-meta">
                <span>{paper.venue}</span>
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
      <Section id="research" title={strings.research} highlight>
        <div className="project-grid">
          {engineering.map(project => <article className="project" key={project.tag.en}>
            <div className="entry-meta">{project.tag[locale]}</div>
            <h3>{project.title[locale]}</h3>
            <p>{project.text[locale]}</p>
            <p className="mentor">{strings.thesis} · {nameFormat[locale]}</p>
            <div className="link-row">{project.docs.map(doc => <DocumentLink key={doc.file} doc={doc} locale={locale}/>)}</div>
          </article>)}
        </div>
      </Section>
      <Section id="awards" title={strings.awards}>
        <div className="entries">
          {awards.map(item => <article className="entry result" key={item.venue + item.year + item.title.en}>
            <span className="year">{item.year}</span>
            <div>
              <div className="entry-meta"><span>{item.venue}</span><AwardBadge item={item} locale={locale}/></div>
              <h3>{item.title[locale]}</h3>
              <p className="mentor">{strings.thesis} · {item.mentor[locale]}</p>
              <div className="link-row">
                <Link className="text-link" href={item.pdf ? base + '/pdf/' + item.pdf : item.href}>{strings.official}</Link>
                {item.localPaper && <DocumentLink doc={{ file: item.localPaper, label: { hu: 'Dolgozat PDF', en: 'Paper PDF' } }} locale={locale}/>}
              </div>
            </div>
          </article>)}
        </div>
      </Section>
      <Section id="teaching" title={strings.teaching} highlight>
        <h3 className="teaching-heading">{strings.bmeTeaching}</h3>
        <p className="section-description">{strings.teachingText}</p>
        <div className="course-grid">
          {courses.map(course => <article className="course" key={course.code}>
            <h3>{locale === 'hu' ? 'Matematika' : 'Mathematics'} {course.code}</h3>
            <div className="link-row">
              <Link className="text-link" href={course.href}>{strings.course}</Link>
              {course.pdf && <Link className="text-link" href={base + '/pdf/' + course.pdf}>{strings.notes}</Link>}
            </div>
          </article>)}
        </div>
        <div className="course-lists">
          {supplementaryCourses.map(group => <section key={group.title.en} className="course">
            <h4>{group.title[locale]}</h4>
            <ul>{group.courses.map(course => <li key={course.en}>
              {course.href ? <Link className="text-link" href={course.href}>{course[locale]}</Link> : course[locale]}
            </li>)}</ul>
          </section>)}
        </div>
        <div className="course corvinus-course">
          <h3>{strings.corvinus}</h3>
          <p>{strings.businessTeaching}</p>
        </div>
      </Section>
      <Section id="international" title={strings.international}>
        <div className="entries">
          <div className="education-records">
            <h3 className="teaching-heading">{strings.study}</h3>
            {education.map(item => <article className="entry publication" key={item.title.en}>
              <div className="entry-meta">{item.period[locale]} · {item.institution[locale]}</div>
              <h3>{item.title[locale]}</h3>
              <p>{item.details[locale]}</p>
            </article>)}
          </div>
          {milestones.map(item => <article className="entry result" key={item.label.en}>
            <span className="year">{item.year}</span>
            <div>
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
      {privateDraft && <Section id="documents" title={strings.archive} highlight>
        <ul className="archive-list">
          {additionalDocuments.filter(doc => resolvePrivate(doc.file)).map(doc => <li key={doc.file}><DocumentLink doc={doc} locale={locale}/></li>)}
        </ul>
      </Section>}
    </main>
    <footer><div className="wrap footer-inner">
      <div><strong>{strings.name}</strong><span>{strings.footer}</span></div>
      <a href="#top">{strings.top}</a>
    </div></footer>
  </>;
}

export function metadataFor(locale) {
  return {
    title: copy[locale].name + ' · ' + copy[locale].footer,
    description: copy[locale].intro,
    alternates: { languages: { en: base + '/en/', hu: base + '/hu/' } },
  };
}
