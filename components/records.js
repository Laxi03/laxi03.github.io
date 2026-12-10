const proceedings = {
  2024: 'https://doi.org/10.5281/zenodo.14680287',
  2025: 'https://doi.org/10.5281/zenodo.18002499',
  2026: 'https://doi.org/10.5281/zenodo.24674441',
};

// Leave email empty to hide it. The CV button appears when public/pdf/cv.pdf exists.
export const contact = {
  email: '',
  cv: 'cv.pdf',
};

export const profiles = [
  { label: 'ORCID', detail: '0009-0005-7903-3810', href: 'https://orcid.org/0009-0005-7903-3810' },
  { label: 'BME TDK', detail: 'tdk.bme.hu', href: 'https://tdk.bme.hu/users/KUN-Laszlo-Akos' },
  { label: 'LinkedIn', detail: 'László Ákos Kun', href: 'https://www.linkedin.com/in/l%C3%A1szl%C3%B3-%C3%A1kos-kun-aa720323b/' },
  { label: 'GitHub', detail: '@Laxi03', href: 'https://github.com/Laxi03' },
];

export const papers = [
  {
    year: 2026, venue: 'SEFI 2026 · 878–886',
    title: 'The Compass of Prevention: Data Driven Strategies to Support First Year Engineering Students at Risk',
    authors: 'László Ákos Kun, Szabolcs Berezvai, Brigitta Szilágyi',
    summary: { en: 'Early indicators of dropout risk in first-year mechatronics engineering.', hu: 'A lemorzsolódási kockázat korai jelzői az elsőéves mechatronikai mérnökhallgatók körében.' },
    doi: '10.5281/zenodo.24589677', proceedings: proceedings[2026], pdf: 'sefi-2026.pdf',
  },
  {
    year: 2026, venue: 'ICITG6',
    title: 'Different Foundations, Common Requirements: Student Diversity and the Challenges of Adaptive Teaching',
    authors: 'László Ákos Kun, Brigitta Szilágyi',
    summary: { en: 'Student diversity and adaptive teaching in higher education.', hu: 'Hallgatói sokféleség és adaptív oktatás a felsőoktatásban.' },
    proceedings: 'https://journals.bme.hu/icitg6', accepted: true, pdf: 'icitg6.pdf', private: true,
  },
  {
    year: 2025, venue: 'SEFI 2025 · 588–596',
    title: 'Novel Adaptive Entry-Level Maths Assessment Test for Sorting Students to Different Level Courses',
    authors: 'László Ákos Kun, Szabolcs Berezvai, Emma Lógó, Brigitta Szilágyi',
    summary: { en: 'An adaptive mathematics entry assessment for course placement.', hu: 'Adaptív matematikai bemeneti mérés a kurzusszintek meghatározásához.' },
    doi: '10.5281/zenodo.17631398', proceedings: proceedings[2025], pdf: 'sefi-2025.pdf',
  },
  {
    year: 2024, venue: 'SEFI 2024 · 661–672',
    title: 'Student Research Societies: The Widest Form of Talent Development',
    authors: 'László Ákos Kun, Szabina Cziráki, Tibor Sándor, Tamás Weiszburg, István Szabó, Szabolcs Berezvai, Brigitta Szilágyi',
    summary: { en: 'Student research societies as a model for academic talent development.', hu: 'A tudományos diákkör mint a felsőoktatási tehetséggondozás egyik formája.' },
    doi: '10.5281/zenodo.14254846', proceedings: proceedings[2024], pdf: 'sefi-2024-talent.pdf',
  },
  {
    year: 2024, venue: 'SEFI 2024 · 68–77',
    title: 'Intervention in Engineering Students’ Maths Education to Overcome the Aftermath of Distance Learning',
    authors: 'Szabolcs Berezvai, Ákos Tamás Köpeczi-Bócz, Tibor Sándor, László Ákos Kun, Brigitta Szilágyi',
    summary: { en: 'A mathematics support programme for engineering students following remote schooling.', hu: 'Matematikai felzárkóztatás mérnökhallgatóknak a távoktatást követően.' },
    doi: '10.5281/zenodo.14254868', proceedings: proceedings[2024], pdf: 'sefi-2024-intervention.pdf',
  },
];

const tdk = 'https://tdk.bme.hu';
const assessmentTitle = {
  en: 'Adaptive mathematics entry assessment and the revised National Core Curriculum',
  hu: 'Az új Nemzeti Alaptanterv által implikált változások hatásainak vizsgálata adaptív, bemeneti mérőteszt segítségével',
};
const assessmentPaper = { file: 'tdk-assessment-2024.pdf', public: true, label: { hu: 'Dolgozat PDF', en: 'Paper PDF' } };

const assessmentSupervisor = { en: 'Dr. Brigitta Szilágyi', hu: 'Dr. Szilágyi Brigitta' };
const drivesSupervisor = { en: 'Nándor Szécsényi', hu: 'Szécsényi Nándor' };

export const awards = [
  { year: 2026, venue: 'BME VIK TDK', supervisor: drivesSupervisor, language: 'en', award: 'third', result: { en: 'Third place', hu: 'III. helyezés' }, title: { en: 'Reinforcement learning for electric-drive speed control', hu: 'Megerősítéses tanulás villamos hajtások fordulatszám-szabályozásában' }, href: tdk + '/conference/VIK/2026/sessions/fizmod/paper/Megerositeses-tanulas-alkalmazasa-villamos', docs: [{ file: 'tdk-vik-2026.pdf', public: true, label: { hu: 'Dolgozat PDF', en: 'Paper PDF' } }, { file: 'tdk-vik-2026-slides.pdf', public: true, label: { hu: 'Előadásdiák PDF', en: 'Slides PDF' } }] },
  { year: 2026, venue: 'BME TTK TDK', supervisor: assessmentSupervisor, language: 'hu', award: 'third', result: { en: 'Third place', hu: 'III. helyezés' }, title: { en: 'Sticky Floors and Glass Ceilings: Academic Mobility and Structural Barriers in Higher Education', hu: 'Ragadós padló és plafon: tanulmányi mobilitás és strukturális beragadás a felsőoktatásban' }, href: tdk + '/conference/TTK/2026/sessions/kogtudorvfiz/paper/Ragados-padlo-es-uvegplafon-tanulmanyi', docs: [{ file: 'tdk-ttk-2026.pdf', public: true, label: { hu: 'Dolgozat PDF', en: 'Paper PDF' } }, { file: 'tdk-ttk-2026-slides.pdf', public: true, label: { hu: 'Előadásdiák PDF', en: 'Slides PDF' } }] },
  { year: 2025, venue: '37. OTDK', supervisor: assessmentSupervisor, language: 'hu', award: 'special', result: { en: 'Jury special prize', hu: 'Zsűri különdíja' }, title: assessmentTitle, pdf: 'otdk-2025-results.pdf#page=3', docs: [assessmentPaper, { file: 'otdk-2025-slides.pdf', public: true, label: { hu: 'Előadásdiák PDF', en: 'Slides PDF' } }] },
  { year: 2025, venue: 'BME GPK TDK', supervisor: drivesSupervisor, language: 'en', award: 'commendation', result: { en: 'Award', hu: 'Jutalom' }, title: { en: 'Simulation of Controlled Electric Drives in a Python-Based Environment', hu: 'Szabályozott villamos hajtások szimulációja Python alapú környezetben' }, href: tdk + '/conference/GPK/2025/sessions/mechatronika/paper/Szabalyozott-villamos-hajtasok-szimulacioja-3', docs: [{ file: 'tdk-drives-2025.pdf', public: true, label: { hu: 'Dolgozat PDF', en: 'Paper PDF' } }] },
  { year: 2024, venue: 'BME TTK TDK', supervisor: assessmentSupervisor, language: 'hu', award: 'first', result: { en: 'First place', hu: 'I. helyezés' }, title: assessmentTitle, href: tdk + '/conference/TTK/2024/sessions/cognitivescience/paper/Az-uj-Nemzeti-Alaptanterv-altal-implikalt', docs: [assessmentPaper, { file: 'tdk-assessment-2024-slides.pdf', public: true, label: { hu: 'Előadásdiák PDF', en: 'Slides PDF' } }] },
];

export const engineering = [
  {
    language: 'en',
    supervisor: drivesSupervisor,
    tag: { en: 'BSc thesis · January 2026', hu: 'BSc-szakdolgozat · 2026. január' },
    image: { file: 'bsc-thesis.jpg', alt: { en: 'Simulated armature voltage, current, speed and torque of a DC drive', hu: 'Egyenáramú hajtás szimulált kapocsfeszültsége, árama, fordulatszáma és nyomatéka' } },
    title: { en: 'Simulation of Controlled Electric Drives in a Python-Based Environment', hu: 'Szabályozott villamos hajtások szimulációja Python alapú környezetben' },
    text: { en: 'Python simulations of DC and permanent-magnet synchronous motor drives, with classical and reinforcement-learning control.', hu: 'Egyenáramú és állandómágneses szinkronmotoros hajtások Python-szimulációja klasszikus és megerősítéses tanuláson alapuló szabályozással.' },
    docs: [
      { label: { en: 'Thesis PDF', hu: 'Szakdolgozat PDF' }, file: 'bsc-thesis.pdf', public: true },
      { label: { en: 'Slides PDF', hu: 'Előadásdiák PDF' }, file: 'bsc-thesis-slides.pdf', public: true },
    ],
  },
  {
    language: 'en',
    supervisor: drivesSupervisor,
    tag: { en: 'Project Laboratory I · 2026', hu: 'Önálló laboratórium I. · 2026' },
    image: { file: 'project-lab-1.jpg', alt: { en: 'RL current control of a PMSM under a 30% stator resistance change', hu: 'PMSM megerősítéses tanuláson alapuló áramszabályozása 30%-os állórész-ellenállás-változásnál' } },
    title: { en: 'Application of Reinforcement Learning in Electric Drive Control', hu: 'Megerősítéses tanulás alkalmazása villamos hajtások szabályozásában' },
    text: { en: 'An investigation of reinforcement learning for electric-drive control, including permanent-magnet synchronous motors.', hu: 'A megerősítéses tanulás vizsgálata villamos hajtások, köztük állandómágneses szinkronmotorok szabályozásában.' },
    docs: [
      { label: { en: 'Report PDF', hu: 'Beszámoló PDF' }, file: 'project-lab-1.pdf', public: true },
      { label: { en: 'Slides PDF', hu: 'Előadásdiák PDF' }, file: 'project-lab-1-slides.pdf', public: true },
    ],
  },
  {
    language: 'en',
    supervisor: drivesSupervisor,
    tag: { en: 'Project Laboratory II · 2026', hu: 'Önálló laboratórium II. · 2026' },
    image: { file: 'project-lab-2.jpg', alt: { en: 'Speed reversal of a DC motor with parameter mismatch: PI and PPO compared', hu: 'Paraméter-eltéréses egyenáramú motor fordulatszám-váltása: PI és PPO összehasonlítva' } },
    title: { en: 'Investigating Exploration in Reinforcement Learning-Based Control', hu: 'Felfedezési stratégiák vizsgálata megerősítéses tanuláson alapuló szabályozásban' },
    text: { en: 'Exploration strategies for reinforcement-learning-based speed control of DC and permanent-magnet synchronous motors.', hu: 'Felfedezési stratégiák egyenáramú és állandómágneses szinkronmotorok megerősítéses tanuláson alapuló fordulatszám-szabályozásához.' },
    docs: [
      { label: { en: 'Report PDF', hu: 'Beszámoló PDF' }, file: 'project-lab-2.pdf', public: true },
      { label: { en: 'Slides PDF', hu: 'Előadásdiák PDF' }, file: 'project-lab-2-slides.pdf', public: true },
    ],
    links: [{ label: { en: 'Source code', hu: 'Forráskód' }, href: 'https://github.com/Laxi03/ppo-electric-drive-control' }],
  },
  {
    language: 'en',
    tag: { en: 'Open-source software · 2026', hu: 'Nyílt forráskódú szoftver · 2026' },
    image: { file: 'podium.jpg', cover: true, alt: { en: 'Podium presenter view with timer, current and next slide, and notes', hu: 'A Podium előadói nézete időzítővel, aktuális és következő diával, jegyzetekkel' } },
    title: { en: 'Podium: presenter view for LaTeX Beamer', hu: 'Podium: előadói nézet LaTeX Beamer-prezentációkhoz' },
    text: { en: 'A macOS app and browser tool that shows a timer, the next slide and speaker notes hidden inside the PDF, while only the slides go to the projector.', hu: 'macOS-alkalmazás és böngészős eszköz, amely időzítőt, a következő diát és a PDF-be rejtett előadói jegyzeteket mutatja, miközben a projektorra csak a diák kerülnek.' },
    docs: [],
    links: [
      { label: { en: 'Project page', hu: 'A projekt oldala' }, path: '/podium/' },
      { label: { en: 'Source on GitHub', hu: 'Forráskód a GitHubon' }, href: 'https://github.com/Laxi03/podium' },
    ],
  },
];

export const education = [
  {
    period: { en: '2026–present', hu: '2026–jelenleg' },
    title: { en: 'MSc in Electrical Engineering', hu: 'Villamosmérnöki MSc' },
    institution: { en: 'BME · Faculty of Electrical Engineering and Informatics', hu: 'BME · Villamosmérnöki és Informatikai Kar' },
    details: { en: 'Major specialization: Computer-Based Systems. Minor specialization: Building Electrical Engineering.', hu: 'Főspecializáció: Számítógép-alapú rendszerek. Mellékspecializáció: Épületvillamosság.' },
  },
  {
    period: { en: 'September 2022 – January 2026', hu: '2022. szeptember – 2026. január' },
    title: { en: 'BSc in Mechatronics Engineering', hu: 'Mechatronikai mérnöki BSc' },
    institution: { en: 'BME · Faculty of Mechanical Engineering', hu: 'BME · Gépészmérnöki Kar' },
    details: { en: 'Degree awarded in January 2026, summa cum laude. Specialization: Smart Device Design.', hu: 'Az oklevelemet 2026 januárjában szereztem. Az oklevél minősítése kiváló. Specializáció: Okos eszközök tervezése.' },
  },
  {
    period: { en: 'Through May 2022', hu: '2022 májusáig' },
    title: { en: 'International Baccalaureate Diploma Programme - IBDP - 42/45', hu: 'Nemzetközi érettségi program - IBDP - 42/45' },
    institution: { en: 'Tóth Árpád Gimnázium, Debrecen', hu: 'Tóth Árpád Gimnázium, Debrecen' },
  },
];

export const milestones = [
  { year: 2025, languages: ['en', 'es'], label: { en: 'EELISA GENIUS · UPM · Madrid', hu: 'EELISA GENIUS · UPM · Madrid' }, text: { en: 'Participated in the Final Interdisciplinary Contest at Universidad Politécnica de Madrid, 19–20 June.', hu: 'Részt vettem a projekt interdiszciplináris döntőjén a Madridi Műszaki Egyetemen, június 19–20-án.' }, href: 'https://eelisa.eu/sseries-genius-event/' },
  { year: 2023, languages: ['en'], label: { en: 'WOME(S)N · UPB · Bucharest', hu: 'WOME(S)N · UPB · Bukarest' }, text: { en: 'Presented “Development and Application of Educational Materials Supported by New Learning Theory Results” with Tibor Sándor at Politehnica Bucharest on 5 October. An activity of EELISA’s SSERIES community coordinated by Antonela Toma.', hu: 'Október 5-én a bukaresti Politehnica Egyetemen mutattam be a Sándor Tiborral közös, új tanuláselméleti eredményekre épülő oktatási anyagfejlesztésről szóló előadást. A programot az EELISA SSERIES közössége szervezte, Antonela Toma koordinálásával.' }, href: 'https://eelisa.eu/results-of-the-2nd-eelisa-joint-call-announced/', docs: [{ label: { en: 'Slides PDF', hu: 'Előadásdiák PDF' }, file: 'eelisa-2023-slides.pdf' }, { label: { en: 'EELISA credential PDF', hu: 'EELISA-tanúsítvány PDF' }, file: 'eelisa-credential.pdf' }] },
  {
    year: 2023,
    languages: ['en'],
    label: { en: 'First EELISA International Conference · UPB · Bucharest', hu: 'Első nemzetközi EELISA-konferencia · UPB · Bukarest' },
    text: {
      en: 'Attended as a participant at Politehnica Bucharest, 4–6 October.',
      hu: 'Résztvevőként voltam jelen a bukaresti Politechnica Egyetemen, október 4–6. között.',
    },
    href: 'https://eelisa.eu/events/firsteelisaconference/',
  },
];

export const courses = [
  { code: 'G1', href: 'https://szilagyi-math.hu/subjects/G1' },
  { code: 'G2', href: 'https://szilagyi-math.hu/subjects/G2' },
  { code: 'G3', href: 'https://szilagyi-math.hu/subjects/G3' },
];
