const proceedings = {
  2024: 'https://doi.org/10.5281/zenodo.14680287',
  2025: 'https://doi.org/10.5281/zenodo.18002499',
  2026: 'https://doi.org/10.5281/zenodo.24674441',
};

export const profiles = [
  { label: 'ORCID', detail: '0009-0005-7903-3810', href: 'https://orcid.org/0009-0005-7903-3810' },
  { label: 'BME TDK', detail: 'tdk.bme.hu', href: 'https://tdk.bme.hu/users/KUN-Laszlo-Akos' },
  { label: 'LinkedIn', detail: 'LinkedIn', href: 'https://www.linkedin.com/in/l%C3%A1szl%C3%B3-%C3%A1kos-kun-aa720323b/' },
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

export const awards = [
  { year: 2026, venue: 'BME VIK TDK', award: 'third', result: { en: 'Third place', hu: 'III. helyezés' }, title: { en: 'Reinforcement learning for electric-drive speed control', hu: 'Megerősítéses tanulás villamos hajtások fordulatszám-szabályozásában' }, mentor: { en: 'Nándor Szécsényi', hu: 'Szécsényi Nándor' }, href: tdk + '/conference/VIK/2026/sessions/fizmod/paper/Megerositeses-tanulas-alkalmazasa-villamos', localPaper: 'tdk-vik-2026.pdf' },
  { year: 2026, venue: 'BME TTK TDK', award: 'third', result: { en: 'Third place', hu: 'III. helyezés' }, title: { en: 'Sticky Floors and Glass Ceilings: Academic Mobility and Structural Barriers in Higher Education', hu: 'Ragadós padló és üvegplafon: tanulmányi mobilitás és strukturális beragadás a felsőoktatásban' }, mentor: { en: 'Brigitta Szilágyi', hu: 'Szilágyi Brigitta' }, href: tdk + '/conference/TTK/2026/sessions/kogtudorvfiz/paper/Ragados-padlo-es-uvegplafon-tanulmanyi', localPaper: 'tdk-ttk-2026.pdf' },
  { year: 2025, venue: '37. OTDK', award: 'special', result: { en: 'Jury special prize', hu: 'Zsűri különdíja' }, title: { en: 'Adaptive mathematics entry assessment and the revised National Core Curriculum', hu: 'Adaptív matematikai bemeneti mérés és az új Nemzeti alaptanterv' }, mentor: { en: 'Brigitta Szilágyi', hu: 'Szilágyi Brigitta' }, pdf: 'otdk-2025-results.pdf#page=3' },
  { year: 2025, venue: 'BME GPK TDK', award: 'commendation', result: { en: 'Award', hu: 'Jutalom' }, title: { en: 'Simulation of Controlled Electric Drives in a Python-Based Environment', hu: 'Szabályozott villamos hajtások szimulációja Python alapú környezetben' }, mentor: { en: 'Nándor Szécsényi', hu: 'Szécsényi Nándor' }, href: tdk + '/conference/GPK/2025/sessions/mechatronika/paper/Szabalyozott-villamos-hajtasok-szimulacioja-3', localPaper: 'tdk-drives-2025.pdf' },
  { year: 2024, venue: 'BME TTK TDK', award: 'first', result: { en: 'First place', hu: 'I. helyezés' }, title: { en: 'Adaptive mathematics entry assessment and the revised National Core Curriculum', hu: 'Az új Nemzeti Alaptanterv által implikált változások hatásainak vizsgálata adaptív, bemeneti mérőteszt segítségével' }, mentor: { en: 'Brigitta Szilágyi', hu: 'Szilágyi Brigitta' }, href: tdk + '/conference/TTK/2024/sessions/cognitivescience/paper/Az-uj-Nemzeti-Alaptanterv-altal-implikalt', localPaper: 'tdk-assessment-2024.pdf' },
];

export const engineering = [
  {
    tag: { en: 'BSc thesis · January 2026', hu: 'BSc-szakdolgozat · 2026. január' },
    title: { en: 'Simulation of Controlled Electric Drives in a Python-Based Environment', hu: 'Szabályozott villamos hajtások szimulációja Python alapú környezetben' },
    text: { en: 'Python simulations of DC and permanent-magnet synchronous motor drives, with classical and reinforcement-learning control.', hu: 'Egyenáramú és állandómágneses szinkronmotoros hajtások Python-szimulációja klasszikus és megerősítéses tanuláson alapuló szabályozással.' },
    docs: [
      { label: { en: 'Thesis PDF', hu: 'Szakdolgozat PDF' }, file: 'bsc-thesis.pdf' },
      { label: { en: 'Slides PDF', hu: 'Diák PDF' }, file: 'bsc-thesis-slides.pdf' },
    ],
  },
  {
    tag: { en: 'Project Laboratory I · 2026', hu: 'Önálló laboratórium I. · 2026' },
    title: { en: 'Application of Reinforcement Learning in Electric Drive Control', hu: 'Megerősítéses tanulás alkalmazása villamos hajtások szabályozásában' },
    text: { en: 'An investigation of reinforcement learning for electric-drive control, including permanent-magnet synchronous motors.', hu: 'A megerősítéses tanulás vizsgálata villamos hajtások, köztük állandómágneses szinkronmotorok szabályozásában.' },
    docs: [
      { label: { en: 'Report PDF', hu: 'Beszámoló PDF' }, file: 'project-lab-1.pdf' },
      { label: { en: 'Slides PDF', hu: 'Diák PDF' }, file: 'project-lab-1-slides.pdf' },
    ],
  },
  {
    tag: { en: 'Project Laboratory II · 2026', hu: 'Önálló laboratórium II. · 2026' },
    title: { en: 'Investigating Exploration in Reinforcement Learning-Based Control', hu: 'Felfedezési stratégiák vizsgálata megerősítéses tanuláson alapuló szabályozásban' },
    text: { en: 'Exploration strategies for reinforcement-learning-based speed control of DC and permanent-magnet synchronous motors.', hu: 'Felfedezési stratégiák egyenáramú és állandómágneses szinkronmotorok megerősítéses tanuláson alapuló fordulatszám-szabályozásához.' },
    docs: [{ label: { en: 'Report PDF', hu: 'Beszámoló PDF' }, file: 'project-lab-2.pdf' }],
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
    details: { en: 'Degree awarded in January 2026. Specialization: Smart Device Design.', hu: 'A diplomámat 2026 januárjában szereztem. Specializáció: Okos eszközök tervezése.' },
  },
];

export const milestones = [
  { year: 2025, label: { en: 'EELISA GENIUS · Madrid', hu: 'EELISA GENIUS · Madrid' }, text: { en: 'Participated in the Final Interdisciplinary Contest at Universidad Politécnica de Madrid, 19–20 June.', hu: 'Részt vettem a projekt interdiszciplináris döntőjén a Madridi Műszaki Egyetemen, június 19–20-án.' }, href: 'https://eelisa.eu/sseries-genius-event/' },
  { year: 2023, label: { en: 'WOME(S)N · Bucharest', hu: 'WOME(S)N · Bukarest' }, text: { en: 'Presented “Development and Application of Educational Materials Supported by New Learning Theory Results” with Tibor Sándor at Politehnica Bucharest on 5 October. An activity of EELISA’s SSERIES community coordinated by Antonela Toma.', hu: 'Október 5-én a bukaresti Politehnica Egyetemen mutattam be a Sándor Tiborral közös, új tanuláselméleti eredményekre épülő oktatási anyagfejlesztésről szóló előadást. A programot az EELISA SSERIES közössége szervezte, Antonela Toma koordinálásával.' }, href: 'https://eelisa.eu/results-of-the-2nd-eelisa-joint-call-announced/', docs: [{ label: { en: 'Slides PDF', hu: 'Diák PDF' }, file: 'eelisa-2023-slides.pdf' }, { label: { en: 'EELISA credential PDF', hu: 'EELISA-tanúsítvány PDF' }, file: 'eelisa-credential.pdf' }] },
  { year: 2022, label: { en: 'International Baccalaureate Diploma Programme', hu: 'Nemzetközi érettségi program' }, text: { en: 'Attended the IB Diploma Programme at Tóth Árpád Gimnázium, Debrecen, through May 2022.', hu: '2022 májusáig a debreceni Tóth Árpád Gimnázium nemzetközi érettségi programjában tanultam.' } },
];

export const courses = [
  { code: 'G1', href: 'https://szilagyi-math.hu/subjects/G1', pdf: 'mathematics-g1.pdf' },
  { code: 'G2', href: 'https://szilagyi-math.hu/subjects/G2', pdf: 'mathematics-g2.pdf' },
  { code: 'G3', href: 'https://szilagyi-math.hu/subjects/G3' },
];

export const supplementaryCourses = [
  {
    title: { en: 'Bridging courses', hu: 'Felzárkóztató tárgyak' },
    courses: [
      { en: 'Mathematics G1F', hu: 'Matematika G1F', href: 'https://szilagyi-math.hu/subjects/G1F' },
      { en: 'Mathematics G2F', hu: 'Matematika G2F' },
      { en: 'Mathematics G3F', hu: 'Matematika G3F' },
    ],
  },
  {
    title: { en: 'Honours and elective courses', hu: 'Tehetséggondozó és választható tárgyak' },
    courses: [
      { en: 'Engineering Applications of Single-Variable Calculus', hu: 'Az egyváltozós analízis mérnöki alkalmazásai' },
      { en: 'Engineering Applications of Multivariable Calculus', hu: 'A többváltozós analízis mérnöki alkalmazásai' },
      { en: 'Geometry of Curves, Surfaces, and Transformations for Engineers', hu: 'Görbék, felületek és transzformációk geometriája mérnököknek' },
      { en: 'Engineering Applications of Differential Equations and Vector Calculus I', hu: 'A differenciálegyenletek és a vektoranalízis mérnöki alkalmazásai 1' },
      { en: 'Engineering Applications of Differential Equations and Vector Calculus II', hu: 'A differenciálegyenletek és a vektoranalízis mérnöki alkalmazásai 2' },
      { en: 'Engineering Applications of Probability and Statistics I', hu: 'A valószínűségszámítás és a statisztika mérnöki alkalmazásai 1' },
      { en: 'Mathematics G4', hu: 'Matematika G4' },
    ],
  },
];

export const additionalDocuments = [
  { label: { en: '2026 VIK TDK paper', hu: '2026. évi VIK TDK-dolgozat' }, file: 'tdk-vik-2026.pdf' },
  { label: { en: '2026 VIK TDK slides', hu: '2026. évi VIK TDK-előadás' }, file: 'tdk-vik-2026-slides.pdf' },
  { label: { en: '2026 TTK TDK paper', hu: '2026. évi TTK TDK-dolgozat' }, file: 'tdk-ttk-2026.pdf' },
  { label: { en: '2026 TTK TDK slides', hu: '2026. évi TTK TDK-előadás' }, file: 'tdk-ttk-2026-slides.pdf' },
  { label: { en: '2025 electric drives TDK paper', hu: '2025. évi villamos hajtások TDK-dolgozat' }, file: 'tdk-drives-2025.pdf' },
  { label: { en: '2025 electric drives TDK slides', hu: '2025. évi villamos hajtások TDK-előadás' }, file: 'tdk-drives-2025-slides.pdf' },
  { label: { en: '2024 adaptive assessment TDK paper', hu: '2024. évi adaptív mérési TDK-dolgozat' }, file: 'tdk-assessment-2024.pdf' },
  { label: { en: '2024 adaptive assessment TDK slides', hu: '2024. évi adaptív mérési TDK-előadás' }, file: 'tdk-assessment-2024-slides.pdf' },
];
