export interface PersonalInfo {
  fullName: string;
  firstName: string;
  lastName: string;
  brandCode: string;
  headline: string;
  shortHeroRole: string;
  tagline: string;
  location: string;
  locationShort: string;
  coordinates: string;
  timezone: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinHandle: string;
  github: string;
  githubUsername: string;
  hasResumePdf: boolean;
  resumePdfPath: string;
  profilePhotoPath: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  locationOrBoard: string;
  period: string;
  statusOrScore: string;
  details?: string;
}

export interface SkillEntry {
  name: string;
  proficiency?: string;
}

export interface SkillCategory {
  title: string;
  iconKey: 'code' | 'globe' | 'brain' | 'wrench' | 'cpu' | 'users';
  skills: SkillEntry[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: 'ai-data' | 'python' | 'c';
  description: string;
  technologies: string[];
  features: string[];
  repoUrl?: string;
  repoLabel?: string;
  limitationNote?: string;
  iconKey: 'bot' | 'package' | 'barChart' | 'wallet' | 'gamepad' | 'calculator' | 'hash' | 'landmark' | 'divide';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuerKey:
    | 'kaggle'
    | 'anthropic'
    | 'google-simplilearn'
    | 'microsoft'
    | 'openai'
    | 'amd';
  credentialUrl?: string;
  statusLabel: string;
  issuedDate?: string;
}

export const HERO_ROLES: string[] = [
  'Aspiring AI/ML Developer',
  'Python Developer',
  'Software Development Enthusiast',
];

export interface LanguageItem {
  name: string;
  level: string;
}

export const PERSONAL_INFO: PersonalInfo = {
  fullName: 'Meghnath Varande',
  firstName: 'Meghnath',
  lastName: 'Varande',
  brandCode: 'MV.DEV',
  headline: 'Aspiring Artificial Intelligence and Machine Learning Developer',
  shortHeroRole: 'Aspiring AI/ML Developer | Python Developer | Software Development Enthusiast',
  tagline:
    'Building practical projects, exploring Artificial Intelligence, and developing software solutions through continuous learning.',
  location: 'Patan, Maharashtra, India',
  locationShort: 'PATAN, IN',
  coordinates: '17.37° N, 73.90° E',
  timezone: 'GMT+5:30',
  email: 'meghnathvarande2@gmail.com',
  phone: '+91 9960147748',
  linkedin: 'https://www.linkedin.com/in/meghnath-varande',
  linkedinHandle: 'meghnath-varande',
  github: 'https://github.com/meghnathvarande2-oss',
  githubUsername: 'meghnathvarande2-oss',
  hasResumePdf: true,
  resumePdfPath: './Meghnath-Varande-Resume.pdf',
  profilePhotoPath: './profile.jpg',
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I am an aspiring AI/ML Developer currently pursuing a Diploma in Artificial Intelligence and Machine Learning. I have a strong interest in Python programming, Machine Learning, Generative AI, Data Science, and Software Development.',
  'I have practical experience working with Python, NumPy, Pandas, C, C++, Java, SQL, HTML, and CSS. I have also explored OpenAI API integration and developed multiple programming projects to strengthen my problem-solving and software development skills.',
  'I continuously improve my technical knowledge through online courses, certifications, hands-on projects, and practical experimentation. My long-term career goals are to become an AI Engineer and Software Developer, contribute to meaningful technology projects, and build useful AI-powered applications.',
];

export const HERO_HIGHLIGHTS: string[] = [
  'Diploma in AI & ML at AITRC, Vita (Aug 2025 – Apr 2028)',
  'Officially selected — Python Developer Intern, Datheon',
  'Hands-on with Python, NumPy, Pandas, OpenAI API, C, C++, Java & SQL',
];

export const HERO_STATS = [
  { value: '9', label: 'Projects' },
  { value: '93%', label: 'SSC Score' },
  { value: 'Datheon', label: 'Selected' },
  { value: 'AI / ML', label: 'Diploma' },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    title: 'Diploma in Artificial Intelligence and Machine Learning',
    institution: 'Adarsh Institute of Technology and Research Centre (AITRC)',
    locationOrBoard: 'Vita, Maharashtra, India',
    period: 'Aug 2025 – Apr 2028 (Expected)',
    statusOrScore: 'Pursuing',
    details: 'Second Year · Third Semester',
  },
  {
    title: 'Secondary School Certificate (SSC)',
    institution: 'Kai. Dnyanojirao Salunkhe High School, Patan',
    locationOrBoard: 'Maharashtra State Board',
    period: 'Feb 2025',
    statusOrScore: '93%',
  },
];

export const INTERNSHIP_SELECTION = {
  title: 'Selected — Python Developer Intern, Datheon',
  organization: 'Datheon',
  status: 'Officially Selected',
  summary:
    'Received official selection confirmation for a Python Developer internship at Datheon. Actively building Python fundamentals, OOP architecture, and data handling skills.',
  repoUrl: 'https://github.com/meghnathvarande2-oss/datheonproject',
};

export const LANGUAGES: LanguageItem[] = [
  { name: 'Marathi', level: 'Fluent' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'English', level: 'Intermediate' },
  { name: 'French', level: 'Beginner' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    iconKey: 'code',
    skills: [
      { name: 'Python', proficiency: 'Intermediate' },
      { name: 'C', proficiency: 'Not separately confirmed' },
      { name: 'C++', proficiency: 'Intermediate' },
      { name: 'Java', proficiency: 'Intermediate' },
      { name: 'SQL', proficiency: 'Intermediate' },
    ],
  },
  {
    title: 'Web Development',
    iconKey: 'globe',
    skills: [
      { name: 'HTML', proficiency: 'Intermediate' },
      { name: 'CSS', proficiency: 'Intermediate' },
    ],
  },
  {
    title: 'AI, Machine Learning & Data Science',
    iconKey: 'brain',
    skills: [
      { name: 'NumPy', proficiency: 'Intermediate' },
      { name: 'Pandas', proficiency: 'Beginner' },
      { name: 'Generative AI', proficiency: 'Intermediate' },
      { name: 'Machine Learning Concepts' },
      { name: 'Prompt Engineering' },
      { name: 'Data Processing & Analysis' },
      { name: 'OpenAI API Integration' },
    ],
  },
  {
    title: 'Tools & Platforms',
    iconKey: 'wrench',
    skills: [
      { name: 'Git' },
      { name: 'GitHub', proficiency: 'Intermediate' },
      { name: 'Visual Studio Code' },
      { name: 'Microsoft 365 Copilot' },
    ],
  },
  {
    title: 'Computer Science Fundamentals',
    iconKey: 'cpu',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Problem Solving' },
      { name: 'Error Handling' },
      { name: 'Input Validation' },
    ],
  },
  {
    title: 'Professional Skills',
    iconKey: 'users',
    skills: [
      { name: 'Communication' },
      { name: 'Teamwork' },
      { name: 'Leadership' },
      { name: 'Presentation' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'megh-ai',
    title: 'Megh AI',
    category: 'AI Assistant',
    filterGroup: 'ai-data',
    description:
      'A Python-based AI assistant integrating an OpenAI API model with internet search functionality.',
    technologies: ['Python', 'OpenAI API', 'Internet Search'],
    features: [
      'AI-powered conversational interface',
      'OpenAI API integration',
      'Internet search capability',
      'Python-based implementation',
    ],
    limitationNote:
      'Scope note: This application does not have laptop file access, local file management, or autonomous computer control.',
    iconKey: 'bot',
  },
  {
    id: 'smart-inventory',
    title: 'Smart Inventory Management System',
    category: 'Python Application',
    filterGroup: 'python',
    description:
      'Console inventory and asset management application built in Python with OOP architecture and JSON data persistence.',
    technologies: ['Python', 'JSON', 'OOP'],
    features: [
      'Add products and update stock',
      'Delete products and search inventory',
      'Track product prices',
      'Generate inventory reports',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/python-project',
    repoLabel: 'Smart_Inventory_System',
    iconKey: 'package',
  },
  {
    id: 'student-analyzer',
    title: 'Student Performance Analyzer',
    category: 'Data Analysis',
    filterGroup: 'ai-data',
    description:
      'Python and NumPy utility to process student marks, compute totals and averages, and assign grades automatically.',
    technologies: ['Python', 'NumPy'],
    features: [
      'Accept student names and subject names',
      'Store marks and calculate totals and averages',
      'Identify minimum, maximum, and top-performing student',
      'Automatic grade assignment via conditional logic',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/python-project',
    repoLabel: 'python-project',
    iconKey: 'barChart',
  },
  {
    id: 'expense-tracker',
    title: 'Personal Expense Tracker',
    category: 'Python Application',
    filterGroup: 'python',
    description:
      'CSV-backed Python CLI tracker to record daily expenses, filter entries, and summarize spending by category.',
    technologies: ['Python', 'CSV'],
    features: [
      'Add and view expenses',
      'Filter expenses by category and date',
      'Generate category-wise spending summaries',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/python-project',
    repoLabel: 'expensestracker',
    iconKey: 'wallet',
  },
  {
    id: 'hangman-game',
    title: 'Hangman Game',
    category: 'Python Game',
    filterGroup: 'python',
    description:
      'Terminal word-guessing game featuring ASCII Hangman graphics, attempt limits, and replay support.',
    technologies: ['Python', 'Random', 'Sets', 'Loops'],
    features: [
      'Random word selection & ASCII Hangman graphics',
      'Six incorrect attempts limit',
      'Letter tracking & duplicate guess prevention',
      'Win/lose conditions and replay option',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/python-project',
    repoLabel: 'hangman.py',
    iconKey: 'gamepad',
  },
  {
    id: 'calculator-converter',
    title: 'Interactive Calculator & Unit Converter',
    category: 'Python Application',
    filterGroup: 'python',
    description:
      'Python CLI tool combining standard arithmetic with currency, distance, and temperature conversions.',
    technologies: ['Python', 'Input Validation'],
    features: [
      'Basic arithmetic operations',
      'Currency conversion',
      'Kilometres-to-miles conversion',
      'Celsius-to-Fahrenheit conversion with input validation',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/python-project',
    repoLabel: 'calculator',
    iconKey: 'calculator',
  },
  {
    id: 'number-word-counter',
    title: 'Number Guessing Game & Word Counter',
    category: 'Python Application',
    filterGroup: 'python',
    description:
      'Menu-driven Python application pairing a guided number guessing game with regex-assisted text metrics.',
    technologies: ['Python', 'Regular Expressions', 'Loops', 'Functions'],
    features: [
      'Random number generation with hints and attempt tracking',
      'Input validation',
      'Word, character, and sentence counting',
      'Menu-driven interface',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/python-project',
    repoLabel: 'numbergessing',
    iconKey: 'hash',
  },
  {
    id: 'atm-management',
    title: 'ATM Management System',
    category: 'C Programming',
    filterGroup: 'c',
    description:
      'Modular C program implementing core banking operations with balance safeguards.',
    technologies: ['C', 'Modular Functions'],
    features: [
      'Deposit and withdraw workflows',
      'Balance checking',
      'Prevents transactions exceeding available balance',
      'Modular programming using functions',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/C-Projects',
    repoLabel: 'C-Projects',
    iconKey: 'landmark',
  },
  {
    id: 'c-calculator',
    title: 'Calculator with Error Handling',
    category: 'C Programming',
    filterGroup: 'c',
    description:
      'Switch-case C calculator enforcing safe arithmetic validation for invalid operators and division by zero.',
    technologies: ['C', 'Switch-Case', 'Error Handling'],
    features: [
      'Arithmetic operations',
      'Switch-case implementation',
      'Division-by-zero handling',
      'Invalid operator handling',
    ],
    repoUrl: 'https://github.com/meghnathvarande2-oss/C-Projects',
    repoLabel: 'C-Projects',
    iconKey: 'divide',
  },
];

export const PRIMARY_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'kaggle-python',
    title: 'Python',
    issuer: 'Kaggle',
    issuerKey: 'kaggle',
    issuedDate: 'Nov 2026',
    credentialUrl: 'https://www.kaggle.com/learn/certification/meghnathvarande/python',
    statusLabel: 'View Credential',
  },
  {
    id: 'anthropic-fluency',
    title: 'AI Fluency for Students',
    issuer: 'Anthropic',
    issuerKey: 'anthropic',
    issuedDate: 'Nov 2026',
    statusLabel: 'Credential Link Pending',
  },
  {
    id: 'google-simplilearn-genai',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google & Simplilearn',
    issuerKey: 'google-simplilearn',
    credentialUrl:
      'https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzODE0IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTA4NDA3MDdfMTEwMDkyMzZfMTc5MTIwOTE2NDM1Mi5wbmcifQ%3D%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F6757%2FIntroduction-to-Generative-AI-Studio%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1654734451814240021&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVD0i28PJIzCqNMkuyrytKTUstKsrMS49PKsovL04tsvXJzMtOTfHMAwBoaqhbQQAAAA%3D%3D',
    statusLabel: 'View Credential',
  },
  {
    id: 'microsoft-copilot',
    title: 'Transform Ideas into Action with Copilot Chat (Basic)',
    issuer: 'Microsoft',
    issuerKey: 'microsoft',
    credentialUrl:
      'https://learn.microsoft.com/en-in/users/meghnathvarande/achievements/h2f33298?ref=https%3A%2F%2Fwww.linkedin.com%2F',
    statusLabel: 'View Credential',
  },
  {
    id: 'openai-foundations',
    title: 'AI Foundations',
    issuer: 'OpenAI Academy',
    issuerKey: 'openai',
    credentialUrl: 'https://oaiacademy.credential.net/9f2b7c06-fcfd-4bd1-9cdc-d3a6240d22ec#acc.uF4iSTBJ',
    statusLabel: 'View Credential',
  },
  {
    id: 'amd-ai',
    title: 'AI on AMD',
    issuer: 'AMD AI Academy',
    issuerKey: 'amd',
    issuedDate: 'Nov 2026',
    statusLabel: 'Credential Link Pending',
  },
];

export const ADDITIONAL_CERTIFICATIONS: {
  issuer: string;
  issuerKey: 'ibm' | 'microsoft' | 'coursera' | 'tcs' | 'hp';
  title: string;
  issuedDate?: string;
}[] = [
  { issuer: 'IBM SkillsBuild', issuerKey: 'ibm', title: 'Foundation in Generative AI' },
  {
    issuer: 'IBM SkillsBuild',
    issuerKey: 'ibm',
    title: 'Using Prompting Techniques to Organize a Daily Work and Personal Routine',
    issuedDate: 'Oct 2026',
  },
  { issuer: 'Microsoft', issuerKey: 'microsoft', title: 'Use AI for Everyday Tasks' },
  { issuer: 'Microsoft', issuerKey: 'microsoft', title: 'Write Effective Prompts' },
  { issuer: 'Coursera', issuerKey: 'coursera', title: 'Yuva AI for All' },
  { issuer: 'TCS iON', issuerKey: 'tcs', title: 'Communication Skills' },
  { issuer: 'TCS iON', issuerKey: 'tcs', title: 'Interview Skills' },
  { issuer: 'HP LIFE', issuerKey: 'hp', title: 'Effective Leadership' },
  { issuer: 'HP LIFE', issuerKey: 'hp', title: 'Effective Presentations' },
];
