import { Project, Experience, Skill, Certification, Education } from './types';

export const personalInfo = {
  name: 'KARUMUDI SAI ROHAN REDDY',
  title: 'Software Engineer & Fresher | Open to Work',
  tagline: 'Passionate Computer Science graduate ready to build robust software systems and scale interactive frontend web applications. Open to full-time developer opportunities.',
  email: 'rohanreddykarumudi@gmail.com',
  phone: '+91 8978587612',
  location: 'Hyderabad, India',
  linkedin: 'https://www.linkedin.com/in/karumudi-sai-rohan-reddy-0ab05326a/',
  github: 'https://github.com/rohanreddy89',
  summary: 'Computer Science and Engineering graduate with internship experience. Strong analytical and problem-solving abilities, passionate about writing clean code and building scalable, responsive software solutions across front-end and back-end systems.',
};

export const projects: Project[] = [
  {
    id: 'cultural-management',
    title: 'Indian Cultural Management Platform',
    subtitle: 'MERN Stack Development (React, Django & MySQL)',
    description: 'A full-stack, comprehensive platform created to showcase, manage, and book reservations for cultural experiences, dance festivals, historical exhibitions, and culinary showcases across India.',
    bullets: [
      'Built a rich, interactive front-end in React with dynamic catalog filtering and search capabilities.',
      'Designed and optimized relational database schemas in MySQL, achieving highly efficient retrieval speeds for heavy media assets.',
      'Constructed robust RESTful API endpoints in Django to handle user reservations, events cataloging, and administrative workflows.',
      'Enhanced general responsiveness and load times, crafting a seamless, immersive interface for regional events.'
    ],
    tags: ['React.js', 'Django', 'MySQL', 'REST API', 'Responsive Design', 'Database Optimization'],
    category: 'fullstack',
    color: 'indigo',
  },
  {
    id: 'webinar-platform',
    title: 'Educational Webinar & Workshop Hub',
    subtitle: 'Java Full-Stack Development (Spring Boot & React)',
    description: 'An advanced e-learning and workshop organization suite supporting seamless webinar scheduling, real-time participant interactions, automated attendance, and safe user authentication.',
    bullets: [
      'Engineered a scalable Java full-stack server architecture utilizing Spring Boot for modularity and type safety.',
      'Implemented robust JWT authentication and user roles (Instructors, Students, Admins) to streamline online learning environments.',
      'Designed a visual dashboard tracking webinars, scheduling workshops, and emailing confirmation links to attendees.',
      'Provided simulated real-time interaction modules featuring active live-chats and interactive Q&A blocks.'
    ],
    tags: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'JWT Auth', 'Event Scheduling'],
    category: 'web',
    color: 'emerald',
  },
];

export const experiences: Experience[] = [
  {
    id: 'lanciere',
    role: 'Associate Engineer Intern',
    company: 'Lanciere Technologies',
    period: 'Current / Recent',
    location: 'Remote / Hyderabad, India',
    bullets: [
      'Configured and maintained 5+ high-performance WebRTC servers utilizing Go (Golang) and LiveKit, supporting reliable, low-latency communication networks.',
      'Integrated 10+ robust REST APIs and secured authentication modules while assisting with deployment and cloud environment testing.',
      'Diligently debugged integration conflicts, reducing recurring server connectivity and real-time streaming issues by 35%.',
      'Collaborated in agile sprint teams, writing reusable, idiomatic Go codebase for back-end microservices.'
    ],
    tags: ['Golang', 'WebRTC', 'LiveKit', 'REST APIs', 'System Integration', 'Backend Dev'],
    type: 'engineering',
    color: 'indigo',
  },
  {
    id: 'spark',
    role: 'Data Science & Business Analytics Intern',
    company: 'The Spark Foundation',
    period: 'Internship',
    location: 'Remote',
    bullets: [
      'Improved digital payment gateway transaction accuracy and reliability by 20% through rigorous data analysis, validation, and outlier filtering.',
      'Engineered 6+ interactive business reporting dashboards and data analytics layouts using Power BI and Microsoft Excel.',
      'Automated standard transactional cleanup processes, significantly cutting down weekly executive reporting times.',
      'Derived key operational bottlenecks from customer transaction pipelines to recommend performance patches to senior engineers.'
    ],
    tags: ['Power BI', 'Excel', 'Data Validation', 'Payment Analysis', 'Dashboards', 'Analytical Reporting'],
    type: 'analytics',
    color: 'amber',
  },
];

export const skills: Skill[] = [
  // Programming
  {
    name: 'Java',
    level: 85,
    category: 'programming',
    description: 'Strong foundation in object-oriented structures, multithreading, and enterprise application patterns.',
    useCase: 'Used to build the core engine of the Educational Webinar Platform and back-end services.',
  },
  {
    name: 'Golang',
    level: 80,
    category: 'programming',
    description: 'Proficient in writing highly concurrent, reliable, and performance-efficient network utilities.',
    useCase: 'Used at Lanciere Technologies to configure WebRTC communication pipelines and coordinate LiveKit streams.',
  },
  {
    name: 'SQL',
    level: 88,
    category: 'programming',
    description: 'Expertise in composing complex joins, schema creation, database indexing, and query speedups.',
    useCase: 'Leveraged to manage cultural and scheduling datasets on MySQL backends for university projects.',
  },
  {
    name: 'Data Structures & Algorithms',
    level: 85,
    category: 'programming',
    description: 'Deep understanding of fundamental computational layouts (trees, graphs, sorting, dynamic planning) to solve algorithmic puzzles.',
    useCase: 'Successfully solved over 200+ structural questions, optimizing logic runtime in systems backend.',
  },
  {
    name: 'Object-Oriented Programming (OOP)',
    level: 90,
    category: 'programming',
    description: 'Adept at encapsulating logic, utilizing inheritance, polymorphism, and dependency injection patterns.',
    useCase: 'Applied across both Java (Spring Boot) and Go architectures to maintain extensible code bases.',
  },

  // Tools
  {
    name: 'React.js',
    level: 88,
    category: 'tools',
    description: 'Adept in component lifecycles, global states, Tailwind styling, and smooth React animations.',
    useCase: 'Built front-end portals for both the Cultural Management Platform and the Webinar Hub.',
  },
  {
    name: 'MySQL',
    level: 85,
    category: 'tools',
    description: 'Experienced in structural database management, scaling tables, and continuous data consistency constraints.',
    useCase: 'Created stable relational databases managing user webinar registrations and cultural event listings.',
  },
  {
    name: 'Spring Boot',
    level: 80,
    category: 'tools',
    description: 'Skilled in building RESTful services, using JPA for database mapping, and implementing security controls.',
    useCase: 'Implemented custom authorization scopes in full-stack projects.',
  },

  // Business & Analytics
  {
    name: 'Excel',
    level: 92,
    category: 'analytics',
    description: 'Advanced spreadsheets, Pivot tables, VLOOKUP/XLOOKUP, scripting, and structural cleaning.',
    useCase: 'Successfully applied at Spark Foundation to filter digital gateway discrepancies.',
  },
  {
    name: 'Power BI',
    level: 85,
    category: 'analytics',
    description: 'Proficient in DAX scripting, visual report designing, and creating dynamic data filters for enterprise metrics.',
    useCase: 'Designed executive-level financial reporting dashboards for Spark Foundation business insights.',
  },

  // Core Competencies
  {
    name: 'Team Collaboration',
    level: 90,
    category: 'core',
    description: 'Exceptional verbal communicator who thrives in multidisciplinary agile sprints and cross-team workshops.',
    useCase: 'Collaborated with senior cloud developers and UX engineers to ship WebRTC integrations smoothly.',
  },
  {
    name: 'Problem Solving',
    level: 95,
    category: 'core',
    description: 'Highly analytical mindset capable of decomposing complex system blocks into manageable components.',
    useCase: 'Diagnosed real-time gateway mismatches to enhance general reliability stats by 20%.',
  },
  {
    name: 'Analytical & Logical Reasoning',
    level: 90,
    category: 'core',
    description: 'Systematic approach to debugging, logging analysis, and structural workflow layout mapping.',
    useCase: 'Mapped complex system state lifecycles to optimize asynchronous tasks without blocking main loops.',
  },
];

export const certifications: Certification[] = [
  {
    id: 'oracle-gen-ai',
    title: 'Oracle Cloud Infrastructure 2024 Generative AI Certified Professional',
    issuer: 'Oracle',
    date: '2024',
    credentialId: 'OCI-GENAI-2024',
    color: 'amber',
  },
  {
    id: 'automation-anywhere',
    title: 'Automation Anywhere Certified Essentials Automation Professional',
    issuer: 'Automation Anywhere',
    date: '2024',
    credentialId: 'AA-CEAP-2024',
    color: 'indigo',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Dec 2025',
    credentialId: 'AWS-CCP-9824',
    color: 'amber',
  },
  {
    id: 'azure-fundamentals',
    title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    date: 'Nov 2025',
    credentialId: 'MS-AZ900-5192',
    color: 'sky',
  },
  {
    id: 'salesforce-ai',
    title: 'Certified AI Associate',
    issuer: 'Salesforce',
    date: 'Oct 2025',
    credentialId: 'SF-AI-ASSOC-3011',
    color: 'indigo',
  },
];

export const educationList: Education[] = [
  {
    institution: 'Koneru Lakshmaiah Education Foundation',
    degree: 'Bachelor of Technology in Computer Science and Engineering (CSE)',
    period: 'May 2026',
    details: 'Specialization in Software Engineering and Data Analytics. Hands-on learning in backend microservices and databases.'
  },
  {
    institution: 'Sri Chaithanya Junior College',
    degree: 'Intermediate Education (Mathematics, Physics, Chemistry)',
    period: 'March 2022',
    details: 'Rigorous analytical groundwork, focusing on competitive problem-solving and mathematics.'
  },
  {
    institution: 'Bhashyam High School',
    degree: 'Secondary School Certificate (SSC)',
    period: 'March 2020',
    details: 'Graduated with top academic standing. Active participant in science exhibitions and coding challenges.'
  }
];

export const themeOptions = [
  {
    id: 'sunset',
    name: 'Sunset Rose',
    primary: 'from-amber-500 to-rose-600',
    accent: 'text-rose-500',
    bgLight: 'bg-rose-50/20',
    bgHover: 'hover:bg-rose-50',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    gradient: 'gradient-text-amber-rose',
    accentColor: '#f43f5e',
    blobColors: ['bg-rose-300', 'bg-amber-300'],
  },
  {
    id: 'cosmic',
    name: 'Cosmic Indigo',
    primary: 'from-indigo-600 to-pink-600',
    accent: 'text-indigo-600',
    bgLight: 'bg-indigo-50/20',
    bgHover: 'hover:bg-indigo-50',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    gradient: 'gradient-text-indigo-pink',
    accentColor: '#6366f1',
    blobColors: ['bg-indigo-300', 'bg-pink-300'],
  },
  {
    id: 'emerald',
    name: 'Emerald Teal',
    primary: 'from-emerald-500 to-cyan-600',
    accent: 'text-emerald-600',
    bgLight: 'bg-emerald-50/20',
    bgHover: 'hover:bg-emerald-50',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    gradient: 'gradient-text-emerald-cyan',
    accentColor: '#10b981',
    blobColors: ['bg-emerald-300', 'bg-cyan-300'],
  },
];
