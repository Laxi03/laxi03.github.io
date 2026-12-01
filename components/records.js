const proceedings = {
  2024: 'https://doi.org/10.5281/zenodo.14680287',
  2025: 'https://doi.org/10.5281/zenodo.18002499',
  2026: 'https://doi.org/10.5281/zenodo.24674441',
};

export const profiles = [
  { label: 'ORCID', detail: '0009-0005-7903-3810', href: 'https://orcid.org/0009-0005-7903-3810' },
  { label: 'BME TDK', detail: 'tdk.bme.hu', href: 'https://tdk.bme.hu/users/KUN-Laszlo-Akos' },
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
  { year: 2026, venue: 'BME VIK TDK', result: { en: 'Third place', hu: 'III. helyezés' }, title: { en: 'Reinforcement learning for electric-drive speed control', hu: 'Megerősítéses tanulás villamos hajtások fordulatszám-szabályozásában' }, mentor: { en: 'Nándor Szécsényi', hu: 'Szécsényi Nándor' }, href: tdk + '/conference/VIK/2026/sessions/fizmod/paper/Megerositeses-tanulas-alkalmazasa-villamos' },
  { year: 2026, venue: 'BME TTK TDK', result: { en: 'Third place', hu: 'III. helyezés' }, title: { en: 'Sticky Floors and Glass Ceilings: Academic Mobility and Structural Barriers in Higher Education', hu: 'Ragadós padló és üvegplafon: tanulmányi mobilitás és strukturális beragadás a felsőoktatásban' }, mentor: { en: 'Brigitta Szilágyi', hu: 'Szilágyi Brigitta' }, href: tdk + '/conference/TTK/2026/sessions/kogtudorvfiz/paper/Ragados-padlo-es-uvegplafon-tanulmanyi' },
  { year: 2025, venue: '37. OTDK', result: { en: 'Jury special prize', hu: 'Zsűri különdíja' }, title: { en: 'Adaptive mathematics entry assessment and the revised National Core Curriculum', hu: 'Adaptív matematikai bemeneti mérés és az új Nemzeti alaptanterv' }, mentor: { en: 'Brigitta Szilágyi', hu: 'Szilágyi Brigitta' }, href: 'https://otdk.hu/wp-content/uploads/2025/07/37_otdk_14-tanulas-es-tanitas_helyezettek_osszesito.pdf#page=3' },
  { year: 2025, venue: 'BME GPK TDK', result: { en: 'Award', hu: 'Jutalom' }, title: { en: 'Simulation of Controlled Electric Drives in a Python-Based Environment', hu: 'Szabályozott villamos hajtások szimulációja Python alapú környezetben' }, mentor: { en: 'Nándor Szécsényi', hu: 'Szécsényi Nándor' }, href: tdk + '/conference/GPK/2025/sessions/mechatronika/paper/Szabalyozott-villamos-hajtasok-szimulacioja-3' },
  { year: 2025, venue: 'BME TTK TDK', result: { en: 'Research entry', hu: 'Kutatási munka' }, title: { en: 'Identifying foundational skills gaps using BME’s 2025 entry assessment', hu: 'Alapvető kompetenciahiányok feltárása a BME 2025-ös komplex bemeneti mérési eredményeinek elemzésével' }, mentor: { en: 'Brigitta Szilágyi', hu: 'Szilágyi Brigitta' }, href: tdk + '/users/KUN-Laszlo-Akos' },
  { year: 2024, venue: 'BME TTK TDK', result: { en: 'First place', hu: 'I. helyezés' }, title: { en: 'Adaptive mathematics entry assessment and the revised National Core Curriculum', hu: 'Az új Nemzeti Alaptanterv által implikált változások hatásainak vizsgálata adaptív, bemeneti mérőteszt segítségével' }, mentor: { en: 'Brigitta Szilágyi', hu: 'Szilágyi Brigitta' }, href: tdk + '/conference/TTK/2024/sessions/cognitivescience/paper/Az-uj-Nemzeti-Alaptanterv-altal-implikalt' },
];

export const engineering = [
  {
    tag: { en: 'BSc thesis · January 2026', hu: 'BSc-szakdolgozat · 2026. január' },
    title: { en: 'Simulation of Controlled Electric Drives in a Python-Based Environment', hu: 'Szabályozott villamos hajtások szimulációja Python alapú környezetben' },
    text: { en: 'Python simulations of DC and permanent-magnet synchronous motor drives, with classical and reinforcement-learning control.', hu: 'Egyenáramú és állandómágneses szinkronmotoros hajtások Python-szimulációja klasszikus és megerősítéses tanuláson alapuló szabályozással.' },
    docs: [
      { label: { en: 'Thesis PDF', hu: 'Szakdolgozat PDF' }, file: 'bsc-thesis.pdf', href: 'https://drive.google.com/file/d/1Ht69d3beGsFr3TKpbpnVX2ylRnYO5CKi/view' },
      { label: { en: 'Slides PDF', hu: 'Diák PDF' }, file: 'bsc-thesis-slides.pdf', href: 'https://drive.google.com/file/d/1nHXoMPLy4OG8GbMwFQXW4GeapgTe-v5_/view' },
    ],
  },
  {
    tag: { en: 'Project Laboratory I · 2026', hu: 'Projektlabor I. · 2026' },
    title: { en: 'Application of Reinforcement Learning in Electric Drive Speed Control', hu: 'Megerősítéses tanulás alkalmazása villamos hajtások szabályozásában' },
    text: { en: 'An investigation of reinforcement learning for electric-drive control, including permanent-magnet synchronous motors.', hu: 'A megerősítéses tanulás vizsgálata villamos hajtások, köztük állandómágneses szinkronmotorok szabályozásában.' },
    docs: [
      { label: { en: 'Report PDF', hu: 'Beszámoló PDF' }, file: 'project-lab-1.pdf', href: 'https://www.overleaf.com/project/699c17408a0bdc986bd76807' },
      { label: { en: 'Slides PDF', hu: 'Diák PDF' }, file: 'project-lab-1-slides.pdf', href: 'https://www.overleaf.com/project/6a1d49c1770fe8ccfa8c59a4' },
    ],
  },
  {
    tag: { en: 'Project Laboratory II · 2026', hu: 'Projektlabor II. · 2026' },
    title: { en: 'Investigating Exploration in Reinforcement Learning-Based Control', hu: 'Felfedezési stratégiák vizsgálata megerősítéses tanuláson alapuló szabályozásban' },
    text: { en: 'Exploration strategies for reinforcement-learning-based speed control of DC and permanent-magnet synchronous motors.', hu: 'Felfedezési stratégiák egyenáramú és állandómágneses szinkronmotorok megerősítéses tanuláson alapuló fordulatszám-szabályozásához.' },
    docs: [{ label: { en: 'Report PDF', hu: 'Beszámoló PDF' }, file: 'project-lab-2.pdf', href: 'https://www.overleaf.com/project/6afaf8bf4d4533ec1c3e5f65' }],
  },
];

export const milestones = [
  { year: 2025, label: { en: 'EELISA GENIUS · Madrid', hu: 'EELISA GENIUS · Madrid' }, text: { en: 'Participated in the Final Interdisciplinary Contest at Universidad Politécnica de Madrid, 19–20 June.', hu: 'Részt vettem a projekt interdiszciplináris döntőjén a Madridi Műszaki Egyetemen, június 19–20-án.' }, href: 'https://eelisa.eu/sseries-genius-event/' },
  { year: 2023, label: { en: 'WOME(S)N · Bucharest', hu: 'WOME(S)N · Bukarest' }, text: { en: 'Presented “Development and Application of Educational Materials Supported by New Learning Theory Results” with Tibor Sándor at Politehnica Bucharest on 5 October. An activity of EELISA’s SSERIES community coordinated by Antonela Toma.', hu: 'Október 5-én a bukaresti Politehnica Egyetemen mutattam be a Sándor Tiborral közös, új tanuláselméleti eredményekre épülő oktatási anyagfejlesztésről szóló előadást. A programot az EELISA SSERIES közössége szervezte, Antonela Toma koordinálásával.' }, href: 'https://eelisa.eu/results-of-the-2nd-eelisa-joint-call-announced/', docs: [{ label: { en: 'Slides PDF', hu: 'Diák PDF' }, file: 'eelisa-2023-slides.pdf', href: 'https://www.overleaf.com/project/6517f83a227a9e51d6d536aa' }, { label: { en: 'EELISA credential PDF', hu: 'EELISA-tanúsítvány PDF' }, file: 'eelisa-credential.pdf' }] },
  { year: 2022, label: { en: 'BME · Mechatronics Engineering', hu: 'BME · Mechatronikai mérnöki BSc' }, text: { en: 'Started BSc studies at Budapest University of Technology and Economics in September.', hu: 'Szeptemberben kezdtem a BSc-tanulmányaimat a Budapesti Műszaki és Gazdaságtudományi Egyetemen.' } },
  { year: 2022, label: { en: 'International Baccalaureate Diploma Programme', hu: 'Nemzetközi érettségi program' }, text: { en: 'Attended the IB Diploma Programme at Tóth Árpád Gimnázium, Debrecen, through May 2022.', hu: '2022 májusáig a debreceni Tóth Árpád Gimnázium nemzetközi érettségi programjában tanultam.' } },
];

export const courses = [
  { code: 'G1', href: 'https://szilagyi-math.hu/subjects/G1', pdf: 'mathematics-g1.pdf' },
  { code: 'G2', href: 'https://szilagyi-math.hu/subjects/G2', pdf: 'mathematics-g2.pdf' },
  { code: 'G3', href: 'https://szilagyi-math.hu/subjects/G3' },
];

export const additionalDocuments = [
  { label: { en: '2026 VIK TDK author manuscript', hu: '2026. évi VIK TDK szerzői kézirat' }, file: 'tdk-vik-2026.pdf', href: 'https://www.overleaf.com/project/6ace010996c0215d6b496b34' },
  { label: { en: '2026 VIK TDK slides', hu: '2026. évi VIK TDK-előadás' }, file: 'tdk-vik-2026-slides.pdf', href: 'https://www.overleaf.com/project/6af2cd5c999a7b44be5a5416' },
  { label: { en: '2026 TTK TDK paper', hu: '2026. évi TTK TDK-dolgozat' }, file: 'tdk-ttk-2026.pdf', href: 'https://www.overleaf.com/project/6ae7979df0d898f00ccd5dff' },
  { label: { en: '2026 TTK TDK slides', hu: '2026. évi TTK TDK-előadás' }, file: 'tdk-ttk-2026-slides.pdf', href: 'https://www.overleaf.com/project/6af9ef4782744101b69e4a4f' },
  { label: { en: '2025 electric drives TDK paper', hu: '2025. évi villamos hajtások TDK-dolgozat' }, file: 'tdk-drives-2025.pdf', href: 'https://www.overleaf.com/project/68ce712871c59ee82028e629' },
  { label: { en: '2025 electric drives TDK slides', hu: '2025. évi villamos hajtások TDK-előadás' }, file: 'tdk-drives-2025-slides.pdf', href: 'https://www.overleaf.com/project/6915cbb5b5a3f5a1335dfbff' },
  { label: { en: '2024 adaptive assessment TDK paper', hu: '2024. évi adaptív mérési TDK-dolgozat' }, file: 'tdk-assessment-2024.pdf', href: 'https://www.overleaf.com/project/671fd9dbe6d06f595d6741c7' },
  { label: { en: '2024 adaptive assessment TDK slides', hu: '2024. évi adaptív mérési TDK-előadás' }, file: 'tdk-assessment-2024-slides.pdf', href: 'https://www.overleaf.com/project/673c64519057397b23c808d0' },
];
