export interface SkillCategory {
  id: 'programming' | 'frameworks' | 'tools';
  title: string;
  subtitle: string;
  items: string[];
}

export type ProjectCategory =
  | 'Web & Full-Stack'
  | 'Web Application'
  | 'Blockchain'
  | 'Python & C';

export type ProjectVisualMotif =
  | 'admission'
  | 'prediction'
  | 'weather'
  | 'graphics';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  context: string;
  description: string;
  technologies: string[];
  techPlaceholder?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  githubPlaceholder?: string;
  image?: string;
  imageAlt?: string;
  visualMotif?: ProjectVisualMotif;
}

export const PERSONAL_INFO = {
  name: 'Dhanush Babu K',
  shortGreetingName: 'Dhanush Babu',
  role: 'Computer Science Engineering Student | Developer',
  heroSubtitle: 'Computer Science Engineering Student | Developer',
  introduction:
    "Hi, I'm Dhanush Babu K, a Computer Science Engineering student passionate about software development, AI/ML, web technologies and building practical digital solutions.",
  tagline: 'Building ideas into real-world applications.',
  location: 'Bengaluru, India',
  university: 'REVA University',
  universityLocation: 'REVA University, Bengaluru',
  degree: 'B.Tech Computer Science Engineering',
  graduationYear: '2029',
  email: 'dhanush07bk@gmail.com',
  githubUrl: 'https://github.com/dhanush07bk-coder',
  githubHandle: 'dhanush07bk-coder',
  linkedinUrl: 'https://www.linkedin.com/in/dhanush-babu-k-893622384/',
  linkedinHandle: 'dhanush-babu-k-893622384',
  profileImage: '/assets/aistudio/Screenshot_2026-10-31_103405_c9131957.png',
  profileImageAlt: 'Portrait photograph of Dhanush Babu K',
};

/**
 * Resume configuration.
 * Serves the unmodified resume PDF directly from `/public/Dhanush_Babu_K_Resume.pdf`.
 */
export const RESUME_CONFIG = {
  fileUrl: '/Dhanush_Babu_K_Resume.pdf',
  fileName: 'Dhanush_Babu_K_Resume.pdf',
  summaryNote:
    'Explore my academic background, technical skills, projects and experience.',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_developer_workspace_1796216887503.jpg',
  alt: 'Minimalist dark software engineering workspace with laptop and ambient emerald edge lighting',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & web fundamentals',
    items: ['Python', 'C', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks and Libraries',
    subtitle: 'Web architecture & data science stack',
    items: ['React', 'Node.js', 'Flask', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
  },
  {
    id: 'tools',
    title: 'Databases and Tools',
    subtitle: 'Data stores, version control & Web3 tooling',
    items: ['MySQL', 'Supabase', 'Git', 'GitHub', 'Vite', 'Hardhat'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'taskflow',
    title: 'TaskFlow',
    category: 'Web & Full-Stack',
    context: 'Productivity · Open Source',
    description:
      'Task management application with authentication, CRUD operations, task categories and priorities.',
    technologies: ['React', 'Vite', 'Supabase'],
    githubUrl: 'https://github.com/dhanush07bk-coder/TaskFlow',
    liveDemoUrl: 'https://task-flow-aimlb-13.vercel.app',
    image: '/src/assets/images/project_taskflow_1796216887968.jpg',
    imageAlt: 'TaskFlow dark-mode task management interface preview',
  },
  {
    id: 'campus-voice',
    title: 'Campus Voice',
    category: 'Web Application',
    context: 'Campus Community',
    description:
      'A campus-focused platform designed to provide students with a digital space to share their voices, express opinions, and engage with campus-related discussions.',
    technologies: [],
    liveDemoUrl: 'https://campus-voice-bay.vercel.app/',
  },
  {
    id: 'footycoach',
    title: 'FootyCoach',
    category: 'Web & Full-Stack',
    context: 'Sports Platform',
    description:
      'Football platform covering training, matches, tournaments and team activities.',
    technologies: ['React', 'Supabase'],
    githubPlaceholder: 'Add GitHub URL in portfolio.ts',
    image: '/src/assets/images/project_footycoach_1796216887800.jpg',
    imageAlt: 'FootyCoach tactical pitch formation visualization',
  },
  {
    id: 'civilense',
    title: 'Civilense',
    category: 'Web & Full-Stack',
    context: 'Civic Platform',
    description: 'Community-driven civic issue reporting and tracking platform.',
    technologies: ['UI/UX Prototyping', 'Product Planning'],
    githubUrl: 'https://github.com/dhanush07bk-coder/CivicLense',
    githubPlaceholder: 'Add GitHub URL in portfolio.ts',
    image: '/src/assets/images/project_civilense_1796216888653.jpg',
    imageAlt: 'Civilense civic issue mapping and city grid visualization',
  },
  {
    id: 'admisia',
    title: 'Admisia',
    category: 'Web & Full-Stack',
    context: 'Management System',
    description: 'Admission management system.',
    technologies: [],
    techPlaceholder: 'Technologies placeholder (edit in portfolio.ts)',
    githubUrl: 'https://github.com/dhanush07bk-coder/Admisia-SEEAIMLB',
    liveDemoUrl: 'https://seeaimlb-admisia.vercel.app',
    githubPlaceholder: 'Add GitHub URL in portfolio.ts',
    visualMotif: 'admission',
  },
  {
    id: 'gradflow',
    title: 'GradFlow',
    category: 'Blockchain',
    context: 'Hack/Sprint · Team Yonko',
    description: 'Blockchain-based online wallet project developed during Hack/Sprint.',
    technologies: ['Hardhat', 'Shardeum Kit'],
    githubPlaceholder: 'Add GitHub URL in portfolio.ts',
    image: '/src/assets/images/project_gradflow_1796216888572.jpg',
    imageAlt: 'GradFlow blockchain wallet architecture visualization',
  },
  {
    id: 'shardeum-prediction-market',
    title: 'Shardeum Prediction Market',
    category: 'Blockchain',
    context: 'Web3 · Shardeum',
    description:
      'Blockchain-based prediction market developed using Shardeum technologies.',
    technologies: ['Shardeum Kit', 'Hardhat'],
    githubPlaceholder: 'Add GitHub URL in portfolio.ts',
    visualMotif: 'prediction',
  },
  {
    id: 'weather-analytics',
    title: 'Weather Analytics',
    category: 'Python & C',
    context: 'Web Analytics',
    description: 'Weather analytics web application built using Python and Flask.',
    technologies: ['Python', 'Flask'],
    githubUrl: 'https://github.com/dhanush07bk-coder/WeatherWise-Pythonproject',
    githubPlaceholder: 'Add GitHub URL in portfolio.ts',
    visualMotif: 'weather',
  },
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor',
    category: 'Python & C',
    context: 'Systems & Graphics',
    description: 'Menu-driven 2D graphics editor implemented in C.',
    technologies: ['C'],
    githubPlaceholder: 'Add GitHub URL in portfolio.ts',
    visualMotif: 'graphics',
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'hack-sprint',
    title: 'Hack/Sprint',
    team: 'Team Yonko',
    outcome: 'Top 30 Finish',
    period: 'Hackathon',
    projectBuilt: 'GradFlow',
    summary:
      'Participated in Hack/Sprint with Team Yonko and achieved a Top 30 finish while developing GradFlow, a blockchain-based online wallet project.',
  },
];
