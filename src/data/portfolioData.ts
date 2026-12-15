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
    | 'amd'
    | 'forage';
  credentialUrl?: string;
  statusLabel: string;
  issuedDate?: string;
}

export const HERO_ROLES: string[] = [
  'AI & ML Diploma Student',
  'Python Developer',
  'Aspiring Research Intern',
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
  headline: 'AI & ML Diploma Student · Aspiring Research Software Engineer',
  shortHeroRole: 'AI & ML Diploma Student | Python Developer | Internship Candidate',
  tagline:
    'Curious about how AI systems work and driven to build useful software. I learn by prototyping with Python, analyzing data, and exploring LLM concepts. I am seeking an AI/ML or software engineering internship where I can contribute, learn, and grow.',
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
  'I am a second-year Diploma student in Artificial Intelligence and Machine Learning at Adarsh Institute of Technology & Research Centre in Vita. I have hands-on project experience with Python and Java application development, SQL databases, data analysis, and API integration.',
  'My work applies object-oriented programming, modular application logic, file handling, JSON data management, and debugging. I am familiar with foundational AI, generative AI, and LLM concepts, and I am developing my understanding of Transformer architectures and machine learning systems.',
  'I am interested in AI research and software engineering opportunities where I can contribute strong Python fundamentals, analytical problem-solving, and a disciplined learning mindset.',
];

export const HERO_HIGHLIGHTS: string[] = [
  'Second-year AI & ML diploma student at AITRC, Vita',
  'Deloitte Australia Data Analytics Job Simulation through Forage',
  'Building projects with Python, Java, SQL, and API integration',
];

export const HERO_STATS = [
  { value: '8', label: 'Portfolio Projects' },
  { value: '93%', label: 'SSC Score' },
  { value: 'Deloitte', label: 'Job Simulation' },
  { value: 'AI / ML', label: 'Diploma' },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    title: 'Diploma in Artificial Intelligence and Machine Learning',
    institution: 'Adarsh Institute of Technology and Research Centre (AITRC)',
    locationOrBoard: 'Vita, Maharashtra, India',
    period: 'Aug 2025 – Apr 2028 (Expected)',
    statusOrScore: 'Pursuing',
    details: 'Second Year · Third Semester · MSBTE, Maharashtra · First-year aggregate: 76.77%',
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
  title: 'Data Analytics Job Simulation',
  organization: 'Deloitte Australia · Forage',
  status: 'Completed · December 2026',
  credentialUrl: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_69e0f86987ffe431beab18d3_1796703796657_completion_certificate.pdf',
  summary:
    'Completed business-focused data analysis and forensic technology tasks using Excel and Tableau. Classified and analyzed data, identified patterns, and created a Tableau dashboard to communicate findings.',
};

export const LANGUAGES: LanguageItem[] = [
  { name: 'Marathi', level: 'Fluent' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'English', level: 'Intermediate' },
  { name: 'French', level: 'Beginner' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { title: 'Programming Languages', iconKey: 'code', skills: [{ name: 'Python' }, { name: 'Java' }, { name: 'C' }, { name: 'C++' }] },
  { title: 'Software Engineering', iconKey: 'cpu', skills: [{ name: 'Object-oriented programming' }, { name: 'Modular design' }, { name: 'Application logic' }, { name: 'File handling' }, { name: 'Debugging' }, { name: 'Reusable components' }] },
  { title: 'Data & Databases', iconKey: 'wrench', skills: [{ name: 'SQL' }, { name: 'MySQL' }, { name: 'Relational database concepts' }, { name: 'JSON' }, { name: 'NumPy' }, { name: 'Pandas' }] },
  { title: 'AI Foundations', iconKey: 'brain', skills: [{ name: 'Generative AI fundamentals' }, { name: 'LLM fundamentals' }, { name: 'Prompt design' }, { name: 'Foundational Transformer concepts' }, { name: 'Machine learning (currently developing)' }, { name: 'Deep learning (currently developing)' }, { name: 'PyTorch (currently developing)' }, { name: 'Model training and evaluation (currently developing)' }, { name: 'Multimodal AI concepts (currently developing)' }] },
  { title: 'APIs & Tools', iconKey: 'globe', skills: [{ name: 'REST/API integration fundamentals' }, { name: 'OpenRouter API' }, { name: 'Git' }, { name: 'GitHub' }, { name: 'VS Code' }, { name: 'Microsoft Excel' }, { name: 'Tableau' }] },
  { title: 'Professional Strengths', iconKey: 'users', skills: [{ name: 'Analytical thinking' }, { name: 'Problem-solving' }, { name: 'Communication' }, { name: 'Teamwork' }, { name: 'Adaptability' }, { name: 'Initiative' }, { name: 'Documentation' }, { name: 'Continuous learning' }] },
];

export const PROJECTS: ProjectItem[] = [
  { id: 'megh-ai', title: 'Megh AI — Personal AI Assistant', category: 'AI Assistant', filterGroup: 'ai-data', description: 'A Python personal AI assistant that integrates an external AI service through the OpenRouter API to process user requests.', technologies: ['Python', 'OpenRouter API'], features: ['External AI service integration', 'Command handling', 'Reusable application components'], iconKey: 'bot' },
  { id: 'smart-inventory', title: 'Smart Inventory Management System', category: 'Python Application', filterGroup: 'python', description: 'A Python inventory application with JSON-based data storage and stock and price tracking.', technologies: ['Python', 'JSON'], features: ['Add, update, delete, and search products', 'Track stock and prices', 'Generate reports'], repoUrl: 'https://github.com/meghnathvarande2-oss/python-project/tree/main/Smart_Inventory_System', repoLabel: 'Smart_Inventory_System', iconKey: 'package' },
  { id: 'student-management', title: 'Student Management System', category: 'Java Application', filterGroup: 'python', description: 'A menu-driven Java application for managing student records with object-oriented design and file handling.', technologies: ['Java', 'OOP', 'File Handling'], features: ['Add, update, search, and delete student records', 'Organize code with classes, objects, and methods', 'Persist student information using files'], iconKey: 'calculator' },
  { id: 'sales-analysis', title: 'Sales and Customer Analysis', category: 'Data Analysis', filterGroup: 'ai-data', description: 'A relational database analysis of customer, product, and transaction data using MySQL queries.', technologies: ['SQL', 'MySQL'], features: ['Use JOINs and aggregate functions', 'Explore trends with GROUP BY and HAVING', 'Use subqueries and CASE statements to examine customer segments'], iconKey: 'barChart' },
  { id: 'student-analyzer', title: 'Student Performance Analyzer', category: 'Data Analysis', filterGroup: 'ai-data', description: 'A Python project that processes student performance data with NumPy and summarizes numerical results.', technologies: ['Python', 'NumPy'], features: ['Process student performance data', 'Summarize numerical results for review'], iconKey: 'divide' },
  { id: 'expense-tracker', title: 'Personal Expense Tracker', category: 'Python · Data Handling', filterGroup: 'python', description: 'A console-based tracker that saves dated expense records to CSV, validates entries, filters spending by date or category, and calculates category totals.', technologies: ['Python', 'CSV', 'Input Validation'], features: ['Record dated expenses by category', 'Persist records in a CSV file', 'Filter records and summarize totals by category'], repoUrl: 'https://github.com/meghnathvarande2-oss/python-project/blob/main/expensestracker', repoLabel: 'expensestracker', iconKey: 'wallet' },
  { id: 'atm-management', title: 'ATM Management System', category: 'C Application', filterGroup: 'c', description: 'A menu-driven C program that lets a user deposit, withdraw, and check an account balance using structs and switch-based control flow.', technologies: ['C', 'Structs', 'Switch Statements'], features: ['Initialize and display a basic bank account', 'Process deposits and withdrawals', 'Check available balance and handle insufficient funds'], repoUrl: 'https://github.com/meghnathvarande2-oss/C-Projects', repoLabel: 'C-Projects', iconKey: 'landmark' },
  { id: 'mauli-furniture-site', title: 'Mauli Furniture Patan — Website Concept', category: 'Web Development', filterGroup: 'python', description: 'A responsive showroom website concept with furniture categories, a gallery, mobile navigation, and enquiry-focused page sections.', technologies: ['HTML', 'Tailwind CSS', 'JavaScript'], features: ['Build a showroom-style landing page', 'Organize furniture categories and gallery content', 'Use responsive navigation and enquiry UI'], repoUrl: 'https://github.com/meghnathvarande2-oss/mauli-furniture-patan', repoLabel: 'mauli-furniture-patan', iconKey: 'package' },
];

export const PRIMARY_CERTIFICATIONS: CertificationItem[] = [
  { id: 'openai-foundations', title: 'AI Foundations Learning Path', issuer: 'OpenAI Academy', issuerKey: 'openai', credentialUrl: 'https://oaiacademy.credential.net/9f2b7c06-fcfd-4bd1-9cdc-d3a6240d22ec#acc.uF4iSTBJ', statusLabel: 'View Credential' },
  { id: 'anthropic-fluency', title: 'AI Fluency for Students', issuer: 'Anthropic', issuerKey: 'anthropic', statusLabel: 'Completed' },
  { id: 'kaggle-python', title: 'Python', issuer: 'Kaggle', issuerKey: 'kaggle', credentialUrl: 'https://www.kaggle.com/learn/certification/meghnathvarande/python', statusLabel: 'View Credential' },
  { id: 'microsoft-ai-tasks', title: 'Use AI for Everyday Tasks', issuer: 'Microsoft', issuerKey: 'microsoft', statusLabel: 'Completed' },
  { id: 'deloitte-job-simulation', title: 'Data Analytics Job Simulation', issuer: 'Deloitte Australia · Forage', issuerKey: 'forage', credentialUrl: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_69e0f86987ffe431beab18d3_1796703796657_completion_certificate.pdf', statusLabel: 'View Certificate' },
];

export const ADDITIONAL_CERTIFICATIONS: {
  issuer: string;
  issuerKey: 'ibm' | 'microsoft' | 'coursera' | 'tcs' | 'hp';
  title: string;
  credentialUrl?: string;
  issuedDate?: string;
}[] = [
  { issuer: 'IBM SkillsBuild', issuerKey: 'ibm', title: 'Foundations in Generative AI' },
  { issuer: 'Microsoft', issuerKey: 'microsoft', title: 'Work Smarter with Copilot' },
  { issuer: 'Microsoft', issuerKey: 'microsoft', title: 'Write Effective Prompts' },
  { issuer: 'Microsoft', issuerKey: 'microsoft', title: 'Copilot 360 Basics' },
  { issuer: 'Coursera', issuerKey: 'coursera', title: 'Yuva AI for All' },
];
