/**
 * Central portfolio data, taken from Piyush Kumar's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

/** Files in public/assets. Relative, so the site works from any folder or host. */
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const profile = {
  fullName: 'Piyush Kumar',
  displayName: 'Piyush Kumar',
  firstName: 'PIYUSH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A KUMAR ORIGINAL',
  role: 'Software Engineer',
  tagline: ['Software Engineer', 'Java & Python', 'Cloud & Systems'],
  intro:
    'I design, build, test, and debug extensible, maintainable, and reliable software systems for networked and cloud-based applications — from REST APIs to low-latency matching engines.',
  about:
    'B.Tech Computer Science and Engineering student at Galgotias University, Greater Noida (2027). Skilled in Java, Python, JavaScript, SQL, and C++20, with hands-on experience in Spring Boot, FastAPI, Django, Docker, and automated deployment.',
  location: 'Greater Noida, UP',
  country: 'India',
  email: 'piyushkr6002@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/piyushkr6002',
    github: 'https://github.com/Piyush-2006',
  },
  resume: {
    pdf: asset('Piyush_Kumar_Resume.pdf'),
    preview: asset('resume-preview.webp'),
    fileName: 'Piyush_Kumar_Resume.pdf',
  },
  portrait: {
    src: asset('portrait-720.webp'),
    small: asset('portrait-420.webp'),
    srcSet: `${asset('portrait-420.webp')} 420w, ${asset('portrait-720.webp')} 720w`,
    alt: 'Piyush Kumar in a black suit and white shirt',
  },
  focus: ['Backend & REST APIs', 'Full-stack web apps', 'Cloud & Docker', 'Machine Learning', 'Low-latency C++20'],
};

export const hero = {
  badge: 'SOFTWARE ENGINEER',
  meta: ['Galgotias University', 'B.Tech CSE 2027', '3 Originals', '250+ LeetCode'],
  chips: [
    { text: '250+ DSA problems', sub: 'LeetCode' },
    { text: 'RIFT Hackathon 2026', sub: 'Runner-up' },
    { text: 'Java · Python · C++20', sub: 'Core Stack' },
  ],
};

export const education = [
  {
    school: 'Galgotias University, Greater Noida',
    short: 'Galgotias University',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Aug 2024 – May 2027',
  },
  {
    school: 'DRIEMS Polytechnic, Cuttack',
    short: 'DRIEMS Polytechnic',
    degree: 'Diploma',
    period: '2021 – 2024',
  },
];

export type Metric = { value: string; label: string };

export type Experience = {
  company: string;
  role: string;
  place: string;
  period: string;
  summary: string;
  stack: string[];
  metrics: Metric[];
  points: string[];
  accent: string;
};

export const experience: Experience[] = [
  {
    company: 'Galgotias University',
    role: 'B.Tech CSE (Software Engineering Focus)',
    place: 'Greater Noida, UP',
    period: 'Aug 2024 – May 2027',
    summary: 'Building networked, cloud-ready software systems, REST APIs, ML pipelines, and high-performance C++20 engines.',
    stack: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'C++20', 'Docker'],
    metrics: [
      { value: '250+', label: 'LeetCode problems solved' },
      { value: '3', label: 'Major Originals built' },
      { value: '3', label: 'Industry certifications' },
      { value: '2×', label: 'Hackathon recognition (2026)' },
    ],
    points: [
      'Wipro TalentNext - Java Full Stack Certification (Jul 2026 – Oct 2026).',
      'AWS Academy Graduate - Cloud Architecting (Jan 2026).',
      'Java Programming Certification - Infosys Springboard (June 2025).',
      'Runner-up, RIFT Hackathon by Physics Wallah (2026); Phase 2 Qualifier, ET AI Hackathon 2.0 (2026).',
    ],
    accent: '#ff3d5a',
  },
  {
    company: 'DRIEMS Polytechnic',
    role: 'Diploma',
    place: 'Cuttack',
    period: '2021 – 2024',
    summary: 'Completed Diploma foundation in engineering, computing fundamentals, and core problem solving.',
    stack: ['C++', 'Java', 'DBMS', 'Operating Systems', 'Computer Networks'],
    metrics: [
      { value: '3 yrs', label: 'Engineering diploma' },
      { value: 'Core CS', label: 'DSA, OOP, DBMS, OS, CN' },
    ],
    points: [
      'Built strong fundamentals in Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.',
      'Transitioned directly into B.Tech Computer Science and Engineering at Galgotias University.',
    ],
    accent: '#ffb547',
  },
];

export type Project = {
  id: string;
  title: string;
  year: string;
  date: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'resume' | 'traffic' | 'demand';
};

export const projects: Project[] = [
  {
    id: 'railswap',
    title: 'RailSwap',
    year: '2026',
    date: 'Dec 2026',
    genre: 'Full Stack • REST APIs',
    logline: 'Railway ticket booking and resale platform connecting ticket sellers and buyers with validated booking workflows.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST APIs'],
    build: [
      'Planned, designed, and developed a networked web application with user requirements gathered to connect ticket sellers and buyers.',
      'Built extensible, maintainable REST APIs using Java, Spring Boot, and MySQL with code reuse, input validation, and clear documentation for booking workflows and eligibility checks.',
      'Tested, debugged, and validated core features in non-production environments to ensure reliability, diagnosability, and secure performance before deployment.',
    ],
    features: ['Ticket booking & resale workflows', 'Eligibility checks & input validation', 'Spring Boot REST APIs', 'MySQL relational schema'],
    metrics: [
      { value: 'Java', label: 'Spring Boot backend' },
      { value: 'React.js', label: 'Responsive frontend' },
      { value: 'MySQL', label: 'Validated data layer' },
    ],
    github: 'https://github.com/Piyush-2006',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'resume',
  },
  {
    id: 'fault-prediction',
    title: 'Software Fault Prediction',
    year: '2025',
    date: 'Nov 2025',
    genre: 'ML • FastAPI • Docker',
    logline: 'Explainable software fault prediction and risk scoring system that flags defect-prone code modules early.',
    stack: ['Python', 'Scikit-learn', 'SHAP', 'FastAPI', 'Docker'],
    build: [
      'Designed and built a Python pipeline to test design hypotheses on code complexity metrics and identify defect-prone software modules early in development.',
      'Developed and containerized a cloud-ready FastAPI and Docker REST API with automated testing, deployment procedures, and maintenance documentation.',
      'Applied diagnosability and structured validation to debug issues and confirm error-free runtime in simulated environments.',
    ],
    features: ['Code complexity risk scoring', 'SHAP explainability', 'FastAPI REST service', 'Dockerized deployment'],
    metrics: [
      { value: 'SHAP', label: 'Explainable risk scoring' },
      { value: 'Docker', label: 'Cloud-ready container' },
      { value: 'FastAPI', label: 'Automated testing & API' },
    ],
    github: 'https://github.com/Piyush-2006',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'demand',
  },
  {
    id: 'limit-order-book',
    title: 'Limit Order Book Engine',
    year: '2026',
    date: 'Oct 2026',
    genre: 'Systems • C++20 • Linux',
    logline: 'In-memory matching engine engineered in C++20 for deterministic Price-Time Priority (FIFO) execution.',
    stack: ['C++20', 'Linux', 'Make'],
    build: [
      'Engineered a local in-memory matching engine in C++20 following a clean code plan for deterministic Price-Time Priority (FIFO) execution.',
      'Built extensible, reusable data structures (pre-allocated order pool, flat direct-index lookups, intrusive doubly linked lists) achieving O(1) operations without dynamic heap allocations.',
      'Automated builds, unit tests, and a 100,000-order benchmark using Makefile on Linux to validate functionality, performance, and error-free runtime in a simulated environment.',
    ],
    features: ['Deterministic FIFO matching', 'O(1) order operations', 'Zero dynamic heap allocations', '100,000-order benchmark'],
    metrics: [
      { value: 'O(1)', label: 'order operations' },
      { value: '100K', label: 'orders benchmarked' },
      { value: 'C++20', label: 'Linux & Makefile' },
    ],
    github: 'https://github.com/Piyush-2006',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'traffic',
  },
];

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };

export const achievements: Achievement[] = [
  {
    id: 'rift-2026',
    title: 'Runner-up',
    org: 'RIFT Hackathon by Physics Wallah (2026)',
    detail: 'Secured Runner-up finish in the RIFT Hackathon organized by Physics Wallah in 2026.',
    laurel: 'Runner-up',
  },
  {
    id: 'et-ai-2026',
    title: 'Phase 2 Qualifier',
    org: 'ET AI Hackathon 2.0 (2026)',
    detail: 'Qualified for Phase 2 in the ET AI Hackathon 2.0.',
    laurel: 'Qualifier',
  },
  {
    id: 'leetcode',
    title: '250+ problems solved',
    org: 'LeetCode • DSA',
    detail: 'Consistent problem-solving practice across data structures and algorithms on LeetCode.',
    laurel: 'DSA',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'Wipro TalentNext', name: 'Java Full Stack Certification (Jul 2026 – Oct 2026)', link: '#' },
  { issuer: 'AWS Academy', name: 'AWS Academy Graduate – Cloud Architecting (Jan 2026)', link: '#' },
  { issuer: 'Infosys Springboard', name: 'Java Programming Certification (June 2025)', link: '#' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & queries',
    skills: [
      { name: 'Java', mono: 'Jv' },
      { name: 'Python', mono: 'Py' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'C++20', mono: 'C+' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, services & web',
    skills: [
      { name: 'Spring Boot', mono: 'Sb' },
      { name: 'Django', mono: 'Dj' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'React.js', mono: 'Re' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational storage',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'PostgreSQL', mono: 'Pg' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control & containers',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Docker', mono: 'Dk' },
      { name: 'Linux', mono: 'Lx' },
      { name: 'Make', mono: 'Mk' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'Core CS',
    subtitle: 'Foundations',
    skills: [
      { name: 'Data Structures & Algorithms', mono: 'Ds' },
      { name: 'OOP', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'Computer Networks', mono: 'Cn' },
    ],
  },
  {
    id: 'practices',
    title: 'Practices',
    subtitle: 'Quality & reliability',
    skills: [
      { name: 'Unit Testing (pytest)', mono: 'Ut' },
      { name: 'Debugging', mono: 'Dg' },
      { name: 'Documentation', mono: 'Dc' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Java: ['RailSwap', 'Wipro TalentNext'],
  'Spring Boot': ['RailSwap'],
  'React.js': ['RailSwap'],
  MySQL: ['RailSwap'],
  Python: ['Software Fault Prediction'],
  FastAPI: ['Software Fault Prediction'],
  Docker: ['Software Fault Prediction'],
  'C++20': ['Limit Order Book Engine'],
  Linux: ['Limit Order Book Engine'],
  'REST APIs': ['RailSwap', 'Software Fault Prediction'],
  'Data Structures & Algorithms': ['250+ LeetCode problems'],
};

export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2021 – 2024',
    synopsis: 'Diploma at DRIEMS Polytechnic, Cuttack, laying the groundwork for software engineering.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Diploma',
        description: 'Completed Diploma at DRIEMS Polytechnic, Cuttack.',
        tags: ['Diploma', 'DRIEMS Polytechnic'],
        runtime: '2021 – 2024',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'B.Tech Begins',
        description: 'Joined Galgotias University, Greater Noida for B.Tech in Computer Science and Engineering.',
        tags: ['B.Tech CSE', 'Galgotias University'],
        runtime: 'Aug 2024 – May 2027',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Cloud & ML',
    period: '2025',
    synopsis: 'Java certification from Infosys Springboard and a containerized ML risk-scoring API.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Java Certified',
        description: 'Earned Java Programming Certification from Infosys Springboard.',
        tags: ['Java', 'Infosys Springboard'],
        runtime: 'June 2025',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'Fault Prediction',
        description: 'Built an Explainable Software Fault Prediction & Risk Scoring System with Python, SHAP, FastAPI, and Docker.',
        tags: ['Python', 'SHAP', 'FastAPI', 'Docker'],
        runtime: 'Nov 2025',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'Systems & Hackathons',
    period: '2026',
    synopsis: 'AWS Cloud Architecting, Wipro Java Full Stack, C++20 matching engine, RailSwap, and hackathon wins.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Cloud Architecting',
        description: 'AWS Academy Graduate – Cloud Architecting (Jan 2026) and Wipro TalentNext Java Full Stack Certification (Jul–Oct 2026).',
        tags: ['AWS', 'Wipro TalentNext'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'Matching Engine',
        description: 'Engineered a C++20 Limit Order Book & Matching Engine with O(1) operations and 100,000-order benchmark.',
        tags: ['C++20', 'Linux', 'Make'],
        runtime: 'Oct 2026',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'RailSwap',
        description: 'Built a Railway Ticket Booking & Resale Platform using Java, Spring Boot, React.js, and MySQL.',
        tags: ['Java', 'Spring Boot', 'React.js'],
        runtime: 'Dec 2026',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Full Stack Original', title: 'RailSwap', detail: 'Java • Spring Boot • React.js', palette: crimson },
  { label: 'Low-Latency Systems', title: 'Order Book Engine', detail: 'C++20 • O(1) • 100K benchmark', palette: amber },
  { label: 'Explainable ML', title: 'Fault Prediction', detail: 'SHAP • FastAPI • Docker', palette: ocean },
  { label: 'Hackathon Win', title: 'RIFT Runner-up', detail: 'Physics Wallah (2026)', palette: violet },
  { label: 'AI Hackathon', title: 'ET AI 2.0', detail: 'Phase 2 Qualifier (2026)', palette: jade },
  { label: 'Cloud Certified', title: 'AWS Academy', detail: 'Cloud Architecting (Jan 2026)', palette: ocean },
  { label: 'Java Full Stack', title: 'Wipro TalentNext', detail: 'Jul 2026 – Oct 2026', palette: crimson },
  { label: 'Problem Solving', title: '250+ LeetCode', detail: 'DSA & Algorithms', palette: jade },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'Galgotias University', lines: ['B.Tech in Computer Science and Engineering', 'Aug 2024 – May 2027 · Greater Noida, UP'] },
  {
    kicker: 'Stack',
    title: 'Software Engineer',
    lines: ['Extensible, maintainable, and reliable software systems', 'Java, Python, JavaScript, SQL, and C++20'],
    chips: ['Spring Boot', 'FastAPI', 'React.js', 'Docker'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['RailSwap: Ticket Booking & Resale Platform', 'Software Fault Prediction: SHAP + FastAPI + Docker', 'Limit Order Book Engine: C++20 O(1) FIFO matching'],
  },
  { kicker: 'Recognition', title: 'Certifications & Awards', lines: ['Runner-up, RIFT Hackathon by Physics Wallah (2026)', 'Phase 2 Qualifier, ET AI Hackathon 2.0 (2026)', 'Wipro TalentNext · AWS Academy · Infosys Springboard'], chips: ['250+ LeetCode'] },
];

export type ProfileId = 'piyush' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'experience' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const mainProfile: ProfileId = 'piyush';

export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  {
    id: 'piyush',
    name: 'Piyush',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'experience', 'originals', 'journey', 'skills', 'moments', 'picks', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, experience and results first',
    color: '#4cc9ff',
    order: ['story', 'experience', 'moments', 'originals', 'skills', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack and GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'experience', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story and highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'about', 'moments', 'experience', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; glyph: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The pilot', glyph: 'P', palette: violet },
  experience: { nav: 'Education', card: 'Education & Certs', meta: 'Galgotias • DRIEMS', glyph: 'CSE', palette: ocean },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, glyph: 'S01', palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} Originals`, glyph: String(projects.length), palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} from the resume`, glyph: String(topPicks.length), palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Genres`, glyph: '{ }', palette: ocean },
  moments: { nav: 'Awards', card: 'Achievements & Certs', meta: `${achievements.length} Awards • ${certifications.length} Certs`, glyph: '★', palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'View and download', glyph: 'CV', palette: violet },
};
