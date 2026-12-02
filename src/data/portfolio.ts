export const HERO_PORTRAIT_URL =
  '/assets/aistudio/Stylized_3D_Portrait_of_a_Young_Man_005fc85e.png';

export const ABOUT_DECORATIONS = {
  topLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  bottomLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  topRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  bottomRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const PROFILE_LINKS = {
  email: 'sarthakmshr12@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sarthaksm',
  linkedinLabel: 'linkedin.com/in/sarthaksm',
  github: 'https://github.com/Sarthaks-dev',
  githubLabel: 'github.com/Sarthaks-dev',
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering',
  institution: 'Kalinga Institute of Industrial Technology (KIIT)',
  period: '2023–2027',
  cgpa: 'CGPA: 8.37/10',
};

export interface WorkScreenshot {
  src: string;
  alt: string;
  label: string;
  caption: string;
  detail: string;
}

export interface SelectedWorkItem {
  number: string;
  name: string;
  description: string;
  category: string;
  year: string;
  technologies: string[];
  highlights: string[];
  screenshots: WorkScreenshot[];
  liveUrl?: string;
  githubUrl?: string;
}

export const SELECTED_WORK: SelectedWorkItem[] = [
  {
    number: '01',
    name: 'Aura AI',
    description:
      'AI career intelligence platform that evaluates resume ATS alignment, identifies role-specific skill gaps, and connects target-role analysis with an interactive strategist copilot and milestone roadmap.',
    category: 'AI Career Platform',
    year: '2026',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'AI / LLM'],
    highlights: [
      'Target role and company ATS match scoring with keyword and impact diagnostics',
      'Explore overview tracking resume readiness, skill gaps, and roadmap progress',
      'Context-synced AI Career Copilot threads anchored to active evaluation targets',
      'Skill intelligence radar comparing profile coverage against target role expectations',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/hero_c99d0157.png',
        alt: 'Aura AI landing interface introducing career trajectory analysis',
        label: 'Landing View',
        caption: 'Aura AI — Career Intelligence Entry',
        detail:
          'Entry interface introducing trajectory analysis, ATS evaluation, and career roadmap workflows.',
      },
      {
        src: '/assets/aistudio/explore_5fcd43e6.png',
        alt: 'Aura AI Explore dashboard showing career readiness, skill gaps, and recommendations',
        label: 'Career Overview',
        caption: 'Explore — Readiness & Trajectory',
        detail:
          'Unified career readiness dashboard surfacing resume strength, active target role, skill gaps, and prioritized actions.',
      },
      {
        src: '/assets/aistudio/resume-ats_236e700b.png',
        alt: 'Aura AI Resume Intelligence view showing ATS match score and keyword alignment',
        label: 'ATS Scanner',
        caption: 'Resume Intelligence & ATS Match',
        detail:
          'Role-targeted resume parsing and ATS compatibility analysis across keyword alignment and formatting depth.',
      },
      {
        src: '/assets/aistudio/copilot_89ba707d.png',
        alt: 'Aura AI Career Copilot multi-thread strategy chat synced with career context',
        label: 'AI Copilot',
        caption: 'Context-Synced Strategy Copilot',
        detail:
          'Multi-thread AI strategist synced live with the active target role, ATS match score, and roadmap milestones.',
      },
      {
        src: '/assets/aistudio/insights-roadmap_ae6bf320.png',
        alt: 'Aura AI Skill Intelligence radar chart and gap-driven career roadmap',
        label: 'Skill Roadmap',
        caption: 'Skill Intelligence & Roadmap',
        detail:
          'Competency radar comparing profile coverage against market expectations alongside checkable roadmap milestones.',
      },
    ],
  },
  {
    number: '02',
    name: 'AgroSense — Smart Agriculture',
    description:
      'Smart agriculture monitoring platform combining multi-farm environmental telemetry—soil moisture, temperature, humidity, rainfall, and weather forecasts—with state-driven isometric farm visualizations and irrigation/drainage status.',
    category: 'Smart Agriculture & IoT',
    year: '2026',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'IoT Telemetry'],
    highlights: [
      'Multi-farm sensor network overview tracking soil moisture, temperature, humidity, and rainfall',
      'Interactive isometric farm visualizations reflecting normal operation and wet-soil drainage states',
      'Farm-specific microclimate weather telemetry covering wind speed, barometer, rain probability, and UV index',
      'Adaptive dark and light dashboard themes across farm switching and alert monitoring',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-02_120728_6034f2dc.png',
        alt: 'AgroSense main dark-theme dashboard displaying Sunrise Agriculture soil moisture, temperature, humidity, and rainfall',
        label: 'Main Dashboard',
        caption: 'Sunrise Agriculture — Telemetry Overview',
        detail:
          'Multi-farm sensor network dashboard monitoring soil moisture, temperature, humidity, rainfall, and open alerts.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-02_120907_b9952c91.png',
        alt: 'AgroSense Sunrise Agriculture isometric farm visualization in normal state',
        label: 'Sunrise Plot',
        caption: 'Farm Visualization — Normal Range',
        detail:
          'Isometric farm detail view showing sensor node telemetry alongside pump, irrigation, and drainage status.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-02_120933_a3313da2.png',
        alt: 'AgroSense River Delta Farm visualization in wet-condition state with high soil moisture detected and drainage open',
        label: 'River Delta Wet',
        caption: 'River Delta Farm — Wet Condition State',
        detail:
          'State-based farm visualization highlighting high soil moisture detection with open drainage control.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-02_120926_1ea97e67.png',
        alt: 'AgroSense Highland Orchards farm visualization with orchard crop layout and normal sensor status',
        label: 'Highland Orchards',
        caption: 'Highland Orchards — Plot State',
        detail:
          'Orchard-specific visualization monitoring sensor status, irrigation valves, and drainage thresholds.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-02_120821_15a08879.png',
        alt: 'AgroSense weather and microclimate telemetry view with humidity, wind speed, barometer, and rain probability',
        label: 'Weather Telemetry',
        caption: 'Microclimate & Weather Dashboard',
        detail:
          'Farm-level weather report displaying feels-like temperature, humidity, wind speed, barometer, and rain probability.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-02_120952_73c1775d.png',
        alt: 'AgroSense light-theme agriculture dashboard view for Sunrise Agriculture',
        label: 'Light Theme',
        caption: 'Adaptive Light-Mode Dashboard',
        detail:
          'Light-theme field telemetry view preserving farm switching, live condition metrics, and alert indicators.',
      },
    ],
  },
  {
    number: '03',
    name: 'AI SQL — Query Generator & Database Assistant',
    description:
      'Conversational database assistant that translates natural-language analytical questions into schema-grounded MySQL queries, validates safety barriers before execution, and generates charts and explanations with a local SQLite fallback.',
    category: 'AI & Databases',
    year: '2026',
    technologies: ['Python', 'Streamlit', 'Groq LLM', 'MySQL', 'SQLite'],
    highlights: [
      'Schema-grounded SQL generation from natural-language analytical prompts',
      'Pre-execution SQL safety validation before querying target tables',
      'Instant result charting and plain-language query explanations',
      'Automatic local SQLite mirror fallback (ai_sales.db) alongside MySQL connectivity',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/ai_sql_1d156e9a.png',
        alt: 'AI SQL Query Generator and Database Assistant interface showing schema status, Groq LLM configuration, and prompt input',
        label: 'Query Workspace',
        caption: 'AI SQL — Natural Language Query Assistant',
        detail:
          'Streamlit interface powered by Groq LLM for schema-grounded MySQL generation, safety verification, and SQLite fallback.',
      },
    ],
  },
  {
    number: '04',
    name: 'RBSK Field Surveyor',
    description:
      'Mobile-first Progressive Web App digitizing RBSK child-health field surveys and DEIC intervention workflows—connecting five-stage screening, follow-up case queues, multidisciplinary case sheets, and program analytics.',
    category: 'Healthcare Workflow PWA',
    year: '2026',
    technologies: [
      'React',
      'TypeScript',
      'Firebase Auth',
      'Firestore',
      'Firebase Hosting',
      'Vitest',
    ],
    highlights: [
      'Five-stage RBSK survey flow (Identity, History, Clinical, Referral, Outcome) with age-based form routing',
      'DEIC follow-up queue with status filters (Pending First Visit, Active, Discharged, Lost to Follow-up)',
      'Program analytics dashboard tracking total surveys, DEIC referrals, flag rates, and top flagged conditions',
      'Prefilled multidisciplinary DEIC case sheets spanning 8 specialist evaluation tracks',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/rbsk1_1db44d85.png',
        alt: 'RBSK Field Surveyor screening workflow showing Identity and Age Profiling step',
        label: 'RBSK Survey',
        caption: 'Child Identity & Age Profiling',
        detail:
          'Five-stage child screening pipeline where date of birth determines screening category and required clinical forms.',
      },
      {
        src: '/assets/aistudio/rbsk2_5f90b7d4.png',
        alt: 'RBSK Field Surveyor DEIC Follow-up queue showing case status filters and referral cards',
        label: 'DEIC Follow-up',
        caption: 'Follow-up Case Management',
        detail:
          'Searchable case management queue tracking total cases, active therapy, overdue reviews, and discharge status.',
      },
      {
        src: '/assets/aistudio/rbsk3_ffedd578.png',
        alt: 'RBSK Field Surveyor analytics dashboard showing survey counts, DEIC cases, and flagged conditions',
        label: 'Analytics',
        caption: 'Program Analytics Dashboard',
        detail:
          'Screening overview surfacing case status distribution and top flagged clinical conditions.',
      },
      {
        src: '/assets/aistudio/rbsk4_d0b9d321.png',
        alt: 'RBSK Field Surveyor DEIC Case Sheet showing prefilled child registration and specialist assessment sections',
        label: 'DEIC Case Sheet',
        caption: 'Multidisciplinary Case Sheet',
        detail:
          'Prefilled child registration linked with Psychologist, Physiotherapist, Early Intervention, Ophthalmology, Audiology, and Speech Therapy records.',
      },
    ],
  },
];

export type TechIconKey =
  | 'python'
  | 'react'
  | 'javascript'
  | 'firebase'
  | 'ml'
  | 'sql'
  | 'nodejs'
  | 'github'
  | 'cloud'
  | 'dsa'
  | 'cpp'
  | 'vite'
  | 'git'
  | 'xgboost';

export interface MarqueeTechItem {
  number: string;
  name: string;
  category: string;
  iconKey: TechIconKey;
  accentColor: string;
  glowColor: string;
  borderHoverColor: string;
}

export const TECH_MARQUEE_ROW_1: MarqueeTechItem[] = [
  {
    number: '01',
    name: 'Python',
    category: 'Programming & ML',
    iconKey: 'python',
    accentColor: '#60A5FA',
    glowColor: 'rgba(96, 165, 250, 0.14)',
    borderHoverColor: 'rgba(96, 165, 250, 0.35)',
  },
  {
    number: '02',
    name: 'React.js',
    category: 'Frontend Engineering',
    iconKey: 'react',
    accentColor: '#67E8F9',
    glowColor: 'rgba(103, 232, 249, 0.14)',
    borderHoverColor: 'rgba(103, 232, 249, 0.35)',
  },
  {
    number: '03',
    name: 'JavaScript',
    category: 'Web Development',
    iconKey: 'javascript',
    accentColor: '#EAB308',
    glowColor: 'rgba(234, 179, 8, 0.12)',
    borderHoverColor: 'rgba(234, 179, 8, 0.32)',
  },
  {
    number: '04',
    name: 'Firebase',
    category: 'Auth, Firestore & Hosting',
    iconKey: 'firebase',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.13)',
    borderHoverColor: 'rgba(245, 158, 11, 0.34)',
  },
  {
    number: '05',
    name: 'Node.js',
    category: 'Backend Runtime',
    iconKey: 'nodejs',
    accentColor: '#4ADE80',
    glowColor: 'rgba(74, 222, 128, 0.12)',
    borderHoverColor: 'rgba(74, 222, 128, 0.32)',
  },
  {
    number: '06',
    name: 'C / C++',
    category: 'Systems & Algorithms',
    iconKey: 'cpp',
    accentColor: '#60A5FA',
    glowColor: 'rgba(96, 165, 250, 0.12)',
    borderHoverColor: 'rgba(96, 165, 250, 0.32)',
  },
  {
    number: '07',
    name: 'Vite',
    category: 'Frontend Build Tooling',
    iconKey: 'vite',
    accentColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.13)',
    borderHoverColor: 'rgba(167, 139, 250, 0.34)',
  },
];

export const TECH_MARQUEE_ROW_2: MarqueeTechItem[] = [
  {
    number: '08',
    name: 'Machine Learning',
    category: 'Scikit-learn · NumPy · Pandas',
    iconKey: 'ml',
    accentColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.14)',
    borderHoverColor: 'rgba(167, 139, 250, 0.35)',
  },
  {
    number: '09',
    name: 'XGBoost & RF',
    category: 'SMOTE · Predictive Modeling',
    iconKey: 'xgboost',
    accentColor: '#818CF8',
    glowColor: 'rgba(129, 140, 248, 0.14)',
    borderHoverColor: 'rgba(129, 140, 248, 0.35)',
  },
  {
    number: '10',
    name: 'SQL & Firestore',
    category: 'Relational & NoSQL Data',
    iconKey: 'sql',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.13)',
    borderHoverColor: 'rgba(56, 189, 248, 0.34)',
  },
  {
    number: '11',
    name: 'Git',
    category: 'Source Control',
    iconKey: 'git',
    accentColor: '#D7E2EA',
    glowColor: 'rgba(215, 226, 234, 0.1)',
    borderHoverColor: 'rgba(215, 226, 234, 0.32)',
  },
  {
    number: '12',
    name: 'GitHub',
    category: 'Collaboration & Workflows',
    iconKey: 'github',
    accentColor: '#E5E7EB',
    glowColor: 'rgba(229, 231, 235, 0.1)',
    borderHoverColor: 'rgba(229, 231, 235, 0.32)',
  },
  {
    number: '13',
    name: 'Cloud Deployment',
    category: 'Firebase Hosting & Production',
    iconKey: 'cloud',
    accentColor: '#7DD3FC',
    glowColor: 'rgba(125, 211, 252, 0.13)',
    borderHoverColor: 'rgba(125, 211, 252, 0.34)',
  },
  {
    number: '14',
    name: 'Data Structures & Algorithms',
    category: 'Core Computer Science',
    iconKey: 'dsa',
    accentColor: '#93C5FD',
    glowColor: 'rgba(147, 197, 253, 0.13)',
    borderHoverColor: 'rgba(147, 197, 253, 0.34)',
  },
];

export interface ExperienceItem {
  number: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  description: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    role: 'AI & Cyber Security Intern',
    organization: 'IFFCO',
    location: 'Paradip',
    period: 'June 2025',
    description:
      'Completed an industry internship in Artificial Intelligence and Cyber Security at Indian Farmers Fertiliser Cooperative Limited (IFFCO), gaining foundational exposure to AI applications, cybersecurity principles, and industrial technology environments.',
  },
  {
    number: '02',
    role: 'Artificial Intelligence Intern',
    organization: 'Learnflu',
    period: 'August 2025 – October 2025',
    description:
      'Completed an AICTE-recognized internship in Artificial Intelligence and Machine Learning, implementing machine learning models and data preprocessing pipelines using Python.',
  },
];

export interface CapabilityGroup {
  number: string;
  category: string;
  skills: string[];
}

export const CAPABILITIES: CapabilityGroup[] = [
  {
    number: '01',
    category: 'Programming',
    skills: ['Python', 'C', 'C++', 'JavaScript'],
  },
  {
    number: '02',
    category: 'Web & Backend',
    skills: ['Node.js', 'React.js', 'HTML', 'CSS', 'Vite'],
  },
  {
    number: '03',
    category: 'Backend / Cloud',
    skills: [
      'Firebase',
      'Firestore',
      'Firebase Authentication',
      'Firebase Hosting',
      'Cloud Deployment',
    ],
  },
  {
    number: '04',
    category: 'Machine Learning & Data',
    skills: [
      'Machine Learning',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'SMOTE',
      'Random Forest',
      'XGBoost',
    ],
  },
  {
    number: '05',
    category: 'Databases',
    skills: ['SQL', 'Firestore'],
  },
  {
    number: '06',
    category: 'Tools',
    skills: ['Git', 'GitHub'],
  },
  {
    number: '07',
    category: 'Core CS',
    skills: [
      'Data Structures',
      'Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Object-Oriented Programming',
    ],
  },
];

export interface ProjectItem {
  number: string;
  category: string;
  name: string;
  year: string;
  summary: string;
  technologies: string[];
  implementation: string[];
  metrics?: { label: string; value: string }[];
  githubUrl?: string;
  demoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'Machine Learning',
    name: 'Heart Disease Prediction — Machine Learning Pipeline',
    year: '2025',
    summary:
      'Built a machine learning pipeline for predictive analytics using SMOTE, Random Forest, and XGBoost.',
    technologies: ['Python', 'Machine Learning', 'Scikit-learn', 'SMOTE', 'Random Forest', 'XGBoost'],
    implementation: [
      'SMOTE class imbalance handling',
      'Random Forest classifier',
      'XGBoost classifier',
      'Predictive analytics pipeline',
    ],
    metrics: [
      { label: 'Accuracy', value: '0.803' },
      { label: 'ROC-AUC', value: '0.898' },
    ],
  },
  {
    number: '02',
    category: 'Embedded & IoT',
    name: 'IoT-Based Health Monitor and Automated Medical Dispenser',
    year: '2025',
    summary:
      'Built an IoT-based healthcare system for real-time vitals monitoring and automated medicine dispensing, designed to support elderly and chronic patient care using embedded systems.',
    technologies: ['IoT', 'Embedded Systems'],
    implementation: [
      'Real-time vitals monitoring',
      'Automated medicine dispensing',
      'Embedded systems architecture',
      'Elderly & chronic patient care support',
    ],
  },
];

export interface AchievementItem {
  number: string;
  highlight: string;
  category: string;
  title: string;
  issuer: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    number: '01',
    highlight: 'PATENT HOLDER',
    category: 'Intellectual Property',
    title: 'AI-Powered Multicurrency Crypto Wallet',
    issuer: 'Indian Patent',
  },
  {
    number: '02',
    highlight: '1ST PLACE',
    category: 'Competition',
    title: 'Project Expo on Cyber Physics and Industrial IoT',
    issuer: 'First Place Winner',
  },
  {
    number: '03',
    highlight: 'SMART INDIA HACKATHON',
    category: 'National Hackathon',
    title: 'Smart India Hackathon',
    issuer: 'Participation',
  },
  {
    number: '04',
    highlight: '150+',
    category: 'Algorithmic Practice',
    title: 'LeetCode Problems Solved',
    issuer: 'Data Structures & Algorithms',
  },
  {
    number: '05',
    highlight: 'AI ON MICROSOFT AZURE',
    category: 'Certification',
    title: 'AI on Microsoft Azure',
    issuer: 'Microsoft / Coursera',
  },
];
