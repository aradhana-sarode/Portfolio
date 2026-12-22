export const profile = {
  name: 'Aradhana Sarode',
  firstName: 'Aradhana',
  monogram: 'AS',
  role: 'Full Stack Developer',
  subRole: 'Java · Spring Boot · React.js · Node.js · AI Integrations',
  location: 'Pune, Maharashtra, India',
  phone: '+91 9302094308',
  phoneHref: 'tel:+919302094308',
  email: 'sarodearadhana2@gmail.com',
  emailHref: 'mailto:sarodearadhana2@gmail.com',
  // Update these URLs with your actual LinkedIn and repository links.
  links: {
    linkedin: 'https://www.linkedin.com/',
    github: 'https://github.com/aradhana-sarode',
  },
  availability: 'Open to Full-Time Roles & Opportunities',
  summary:
    'Entry-Level Full Stack Developer with hands-on internship experience in developing web applications using Java, Spring Boot, React.js, Node.js, and Express.js. Skilled in REST API development, database integration, authentication, debugging, and API testing. Experienced in building AI-integrated healthcare and donor-management applications using MySQL and MongoDB. Strong understanding of OOP, DBMS, and full-stack development fundamentals.',
  highlights: [
    {
      label: 'Degree',
      value: 'B.Tech. CSE',
      detail: 'AI & ML · 8.17 CGPA',
      tone: 'plum',
    },
    {
      label: 'Experience',
      value: '3 Roles',
      detail: 'Internships & AI Data',
      tone: 'rose',
    },
    {
      label: 'Core Stacks',
      value: 'Dual Stack',
      detail: 'Java Spring & MERN',
      tone: 'sage',
    },
    {
      label: 'AI APIs',
      value: 'Gemini & Claude',
      detail: 'Applied LLM Integration',
      tone: 'plum',
    },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    tone: 'plum',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    tone: 'rose',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Thymeleaf'],
  },
  {
    id: 'backend',
    label: 'Backend',
    tone: 'sage',
    skills: ['Spring Boot', 'Spring MVC', 'Node.js', 'Express.js', 'Hibernate'],
  },
  {
    id: 'databases',
    label: 'Databases',
    tone: 'plum',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    id: 'ai',
    label: 'AI & Integrations',
    tone: 'rose',
    skills: [
      'Google Gemini API',
      'Claude AI API',
      'REST APIs',
      'JWT Authentication',
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    tone: 'sage',
    skills: ['Git', 'GitHub', 'Postman', 'Docker'],
  },
  {
    id: 'concepts',
    label: 'Core Concepts',
    tone: 'plum',
    skills: [
      'OOP',
      'DBMS',
      'RESTful Architecture',
      'CRUD Operations',
      'Computer Networks',
    ],
  },
];

export const experiences = [
  {
    id: 'solinix',
    company: 'Solinix Software Solutions',
    role: 'Full Stack Developer Intern',
    location: 'Bengaluru, India',
    period: 'July 2026 – Present',
    periodNote: 'Update end month/year in src/data/portfolioData.js if completed',
    tone: 'plum',
    tech: ['React.js', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'Postman', 'Git'],
    bullets: [
      'Contributed to frontend and backend development of web application features using React.js, JavaScript, TypeScript, Node.js, and Express.js.',
      'Developed and integrated REST APIs and implemented application logic for database-driven features.',
      'Debugged application issues, performed API testing using Postman, and managed code changes using Git and GitHub.',
    ],
  },
  {
    id: 'qualitas',
    company: 'Qualitas Global',
    role: 'Data Annotator',
    location: 'Pune, India',
    period: 'February 2026 – June 2026',
    tone: 'rose',
    tech: ['AI/ML Datasets', 'Data Labeling', 'Quality Checks', 'Data Validation'],
    bullets: [
      'Annotated, labeled, and categorized datasets to support AI/ML model training and evaluation.',
      'Performed data validation and quality checks while following project guidelines to maintain accuracy and consistency.',
    ],
  },
  {
    id: 'lgm',
    company: 'Let’s Grow More Private Limited',
    role: 'Java Full Stack Developer Intern',
    location: 'Remote, India',
    period: 'July 2025 – November 2025',
    tone: 'sage',
    tech: ['Java', 'Spring Framework', 'Hibernate ORM', 'Search Module'],
    bullets: [
      'Developed Java-based application functionality using Spring Framework for backend development.',
      'Implemented database integration and entity mapping using Hibernate ORM.',
      'Developed a search engine module using Spring technologies to support data retrieval.',
    ],
  },
];

export const projects = [
  {
    id: 'sha-health-assistant',
    number: '01',
    title: 'SHA – Smart Health Assistant',
    shortTitle: 'Smart Health Assistant',
    category: 'Full Stack & AI',
    tagline:
      'AI-assisted healthcare platform for intelligent health guidance and emergency-support workflows.',
    githubUrl: 'https://github.com/aradhana-sarode',
    tone: 'plum',
    previewType: 'health',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Auth',
      'Google Gemini API',
      'Claude AI API',
    ],
    highlights: [
      'Developed a full-stack healthcare application providing AI-assisted health guidance and emergency-support features.',
      'Built backend services using Node.js, Express.js, MongoDB, REST APIs, and JWT authentication.',
      'Developed a responsive React.js interface and integrated Google Gemini and Claude APIs for AI-powered health insights.',
    ],
    architecture: [
      { layer: 'Interface', detail: 'Responsive React.js client for guidance & emergency flows' },
      { layer: 'API Layer', detail: 'Node.js & Express.js REST APIs secured with JWT authentication' },
      { layer: 'AI Engine', detail: 'Dual integration with Google Gemini & Claude AI APIs' },
      { layer: 'Storage', detail: 'MongoDB document database for user & health records' },
    ],
  },
  {
    id: 'organ-sharing',
    number: '02',
    title: 'Organ Sharing – Donor Management Application',
    shortTitle: 'Organ Sharing Platform',
    category: 'Java Full Stack',
    tagline:
      'Structured donor-management web application supporting donor registration and recipient matching.',
    githubUrl: 'https://github.com/aradhana-sarode',
    tone: 'sage',
    previewType: 'organ',
    stack: ['Java', 'Spring Boot', 'Spring MVC', 'MySQL', 'HTML', 'CSS', 'Thymeleaf'],
    highlights: [
      'Developed a donor-management web application supporting donor registration and recipient matching.',
      'Implemented backend functionality and CRUD operations using Java, Spring Boot, Spring MVC, and MySQL.',
      'Created user-facing pages using HTML, CSS, and Thymeleaf.',
    ],
    architecture: [
      { layer: 'Views', detail: 'Server-rendered user pages built with HTML, CSS & Thymeleaf' },
      { layer: 'Controller', detail: 'Spring MVC routing for registration and matching workflows' },
      { layer: 'Backend', detail: 'Java & Spring Boot service layer implementing CRUD operations' },
      { layer: 'Database', detail: 'Relational MySQL schema for donors and recipient records' },
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology (B.Tech.)',
    specialization: 'Computer Science Engineering (AI & ML)',
    institution: 'TIT College of Technology, Bhopal',
    period: 'Aug 2021 – Jul 2025',
    scoreLabel: 'CGPA',
    scoreValue: '8.17 / 10',
    progress: 81.7,
    tone: 'plum',
  },
  {
    degree: 'Higher Secondary Education (12th)',
    specialization: 'Senior Secondary',
    institution: 'Board Examination',
    period: 'June 2021',
    scoreLabel: 'Percentage',
    scoreValue: '79.4%',
    progress: 79.4,
    tone: 'rose',
  },
  {
    degree: 'Secondary Education (10th)',
    specialization: 'Secondary School',
    institution: 'Board Examination',
    period: 'May 2019',
    scoreLabel: 'Percentage',
    scoreValue: '79.8%',
    progress: 79.8,
    tone: 'sage',
  },
];

export const certifications = [
  {
    title: 'Java Full Stack Developer',
    issuer: 'Profound Institute',
    period: 'Certified',
    tone: 'plum',
  },
  {
    title: 'Test Engineer Certification',
    issuer: 'Infosys CSR Training Program in collaboration with ICT Academy',
    period: 'January 2025 – June 2025',
    tone: 'rose',
  },
  {
    title: 'Workshop on Internet of Things (IoT)',
    issuer: 'TIT-E, in association with Indexes Infotech Pvt. Ltd.',
    period: 'Workshop',
    tone: 'sage',
  },
];

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
