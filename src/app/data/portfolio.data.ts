import {
  AboutData,
  CertificationItem,
  ContactData,
  ExperienceEntry,
  HeroData,
  NavItem,
  ProjectItem,
  SkillGroup,
} from '../models/portfolio.models';

/**
 * Modular Portfolio Content Configuration for Haritha L N.
 * Update any array or object below to populate or extend individual sections.
 */

export const NAV_ITEMS: NavItem[] = [
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'experience', label: 'Experience'},
  {id: 'projects', label: 'Projects'},
  {id: 'certifications', label: 'Certifications'},
];

export const HERO_DATA: HeroData = {
  name: 'Haritha L N',
  location: 'Bangalore, India',
  headline: '.NET Full Stack Developer | Angular | ASP.NET Core | AI Integration',
  introduction:
    '.NET Full Stack Developer with 1.8 years of professional experience and 1 year of .NET internship experience. Experienced in developing web and mobile applications, REST APIs, database-driven applications and AI-integrated solutions.',
  primaryCtaLabel: 'View Projects',
  secondaryCtaLabel: 'Get in Touch',
  resumeUrl: '/assets/aistudio/Haritha_Resume_c4754c16.pdf',
  resumeFileName: 'Haritha_LN_Resume.pdf',
  visualUrl: '/src/assets/images/hero_architecture_visual_1797582220923.jpg',
  visualAlt:
    'Isometric dark navy and cyan architectural layers representing modular full-stack software engineering',
  highlights: [
    {
      value: '1.8 Years',
      label: 'Professional Experience',
      context: '.NET Full Stack Engineering',
    },
    {
      value: '1 Year',
      label: 'Internship Experience',
      context: '.NET Application Development',
    },
    {
      value: 'Bangalore, India',
      label: 'Location',
      context: 'Open to full-time opportunities',
    },
  ],
};

export const ABOUT_DATA: AboutData = {
  sectionNumber: '01',
  title: 'About Me',
  subtitle: 'Building enterprise financial systems, full-stack web & mobile apps, and AI-integrated software.',
  location: 'Bangalore, India',
  paragraphs: [
    'I am a .NET Full Stack Developer with 1.8 years of professional experience and 1 year of .NET internship experience.',
    'I have hands-on experience developing and maintaining enterprise financial applications, web applications and mobile applications.',
    'My technical experience includes C#, ASP.NET Core, ASP.NET MVC, Web API, Angular, Entity Framework Core, SQL Server, MySQL and Python.',
    'I have experience in REST API development, database operations, production troubleshooting, application enhancements and AI integration.',
    'I have also developed SmartBudget, a personal finance management application using Angular, ASP.NET Core 8, SQL Server and Gemini AI.',
    'I am interested in building scalable applications and integrating AI into real-world software solutions.',
  ],
  focusAreas: [
    {
      index: '01.',
      title: 'Enterprise Financial, Web & Mobile Apps',
      description:
        'Developing and maintaining enterprise financial workflows across web and mobile platforms using .NET, Angular, and relational databases.',
    },
    {
      index: '02.',
      title: 'REST APIs, Databases & Production Support',
      description:
        'Designing Web API services, optimizing SQL Server & MySQL queries and stored procedures, and resolving production issues.',
    },
    {
      index: '03.',
      title: 'AI Integration & SmartBudget',
      description:
        'Combining Angular, ASP.NET Core 8, SQL Server, and Gemini AI to build practical, intelligent financial and automation solutions.',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    category: 'backend',
    categoryLabel: 'Server & APIs',
    title: 'Backend',
    icon: 'server',
    summary:
      'Enterprise .NET application engineering, RESTful Web APIs, ORM data access, and secure JWT authentication.',
    items: [
      'C#',
      'ASP.NET Core',
      'ASP.NET MVC',
      'Web API',
      'REST APIs',
      'Entity Framework Core',
      'LINQ',
      'JWT Authentication',
      'WCF',
    ],
  },
  {
    id: 'frontend',
    category: 'frontend',
    categoryLabel: 'Client & UI Engineering',
    title: 'Frontend',
    icon: 'code',
    summary:
      'Component-driven Angular applications, modern TypeScript, responsive interfaces, and interactive client workflows.',
    items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'AJAX'],
  },
  {
    id: 'database',
    category: 'database',
    categoryLabel: 'Data Persistence',
    title: 'Database',
    icon: 'database',
    summary:
      'Relational and NoSQL data modeling, complex querying, stored procedures, and database troubleshooting.',
    items: ['SQL Server', 'MySQL', 'MongoDB', 'Stored Procedures'],
  },
  {
    id: 'architecture',
    category: 'architecture',
    categoryLabel: 'Software Design',
    title: 'Architecture',
    icon: 'layers',
    summary:
      'Maintainable, testable multi-layer engineering patterns for scalable enterprise codebases.',
    items: [
      'Clean Architecture',
      'Repository Pattern',
      'Unit of Work',
      'Dependency Injection',
      'AutoMapper',
    ],
  },
  {
    id: 'ai',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    title: 'AI',
    icon: 'cpu',
    summary:
      'Integrating Gemini AI capabilities into full-stack products alongside Python data automation and AI-assisted workflows.',
    items: ['Gemini API', 'Google AI Studio', 'GitHub Copilot', 'Python'],
  },
  {
    id: 'cloud',
    category: 'cloud',
    categoryLabel: 'Deployment & Tooling',
    title: 'Cloud and Tools',
    icon: 'cloud',
    summary:
      'Cloud deployment environments, version control, API testing, and daily development IDEs.',
    items: [
      'AWS',
      'Azure App Service',
      'Git',
      'GitHub',
      'Visual Studio',
      'VS Code',
      'Swagger',
      'Postman',
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    id: 'exp-altius',
    role: 'Software Developer – .NET Full Stack / Android',
    organization: 'Altius Technologies',
    employmentType: 'Full-Time',
    duration: '1.8 Years',
    period: 'February 2024 – October 2025',
    location: 'Coimbatore, India',
    summary:
      'Developed and maintained enterprise financial applications across two web applications and one mobile application using .NET Framework, Angular, MySQL, Python, and AWS.',
    highlights: [
      'Developed and maintained enterprise financial applications using .NET Framework, Angular and MySQL.',
      'Worked on two web applications and one mobile application.',
      'Implemented new business functionality, including multiple payment modes.',
      'Developed and integrated REST APIs.',
      'Worked on MySQL queries, stored procedures and database troubleshooting.',
      'Used Python scripts for numerical computations, data analysis and automation.',
      'Resolved production issues and delivered application enhancements.',
      'Collaborated with QA and business teams.',
      'Worked with AWS-deployed applications.',
    ],
    technologies: [
      '.NET Framework',
      'Angular',
      'Android',
      'MySQL',
      'REST APIs',
      'Python',
      'AWS',
    ],
  },
  {
    id: 'exp-cubiksoft',
    role: '.NET Developer Intern',
    organization: 'Cubiksoft Technologies',
    employmentType: 'Internship',
    duration: '1 Year',
    period: 'January 2023 – December 2023',
    location: 'Coimbatore, India',
    summary:
      'Built full-stack web application features using C#, ASP.NET MVC, Entity Framework, SQL Server, LINQ, and front-end web technologies.',
    highlights: [
      'Developed web applications using C#, ASP.NET MVC and Entity Framework.',
      'Worked with SQL Server and LINQ.',
      'Built application functionality using HTML, CSS, JavaScript and AJAX.',
    ],
    technologies: [
      'C#',
      'ASP.NET MVC',
      'Entity Framework',
      'SQL Server',
      'LINQ',
      'HTML',
      'CSS',
      'JavaScript',
      'AJAX',
    ],
  },
];

export const PROJECT_LIST: ProjectItem[] = [
  {
    id: 'proj-smartbudget',
    title: 'SmartBudget – AI-Powered Personal Finance Management System',
    category: 'fullstack',
    categoryLabel: 'Featured Full Stack & AI',
    featured: true,
    icon: 'layers',
    summary:
      'A full-stack personal finance management application that helps users manage monthly budgets, track expenses, monitor savings goals and receive personalized AI-powered financial insights.',
    architectureOverview:
      'Built on Clean Architecture separating the Angular 18 client, ASP.NET Core 8 Web API, SmartBudget.Core domain layer, SmartBudget.Infrastructure persistence layer, and SQL Server, with Gemini AI integrated as an external intelligence service through the ASP.NET Core backend.',
    role: 'Full Stack .NET & Angular Developer',
    stackSummary:
      'Angular 18 | ASP.NET Core 8 | SQL Server | EF Core | JWT | Gemini API | Clean Architecture',
    technologies: [
      'Angular 18',
      'ASP.NET Core 8',
      'C#',
      'SQL Server',
      'Entity Framework Core',
      'JWT Authentication',
      'Gemini API',
      'Swagger',
    ],
    deliverables: [
      'User registration and login with JWT authentication.',
      'Dashboard displaying financial information.',
      'Monthly budget management.',
      'Category-based expense tracking.',
      'Budget limit monitoring and spending alerts.',
      'Financial reports and expense analysis.',
      'Savings goal management.',
      'Automated savings calculations.',
      'Gemini AI-powered financial insights and personalized savings recommendations.',
    ],
    architectureLayers: [
      {name: 'Angular Frontend', subtitle: 'Angular 18 Client SPA'},
      {name: 'ASP.NET Core 8 Web API', subtitle: 'REST Controllers · JWT · Swagger'},
      {name: 'SmartBudget.Core', subtitle: 'Domain Entities · Interfaces'},
      {name: 'SmartBudget.Infrastructure', subtitle: 'EF Core · Repositories · Unit of Work'},
      {name: 'SQL Server', subtitle: 'Relational Database'},
    ],
    architecturePatterns: [
      'Clean Architecture',
      'Repository Pattern',
      'Unit of Work',
      'Dependency Injection',
      'Entity Framework Core',
    ],
    externalAiIntegration: {
      serviceName: 'Gemini AI',
      integratedInto: 'ASP.NET Core 8 Web API',
      headline: 'Gemini AI-Powered Financial Insights',
      paragraphs: [
        'Gemini API is integrated into the ASP.NET Core backend to analyze financial information such as monthly income, expenses, budget categories and savings goals.',
        'It generates personalized financial insights and recommendations to help users understand their spending patterns and improve savings.',
      ],
    },
    screenshotSlots: [
      {
        title: 'Dashboard',
        caption: 'Main financial dashboard and household budget overview.',
        imageUrl: '/assets/aistudio/1000629570_a91d1200.png',
      },
      {
        title: 'Budget Setup',
        caption: 'Monthly income and category-wise budget allocation.',
        imageUrl: '/assets/aistudio/1000629673_1910709f.jpg',
      },
      {
        title: 'Expense Tracking',
        caption: 'Daily expense entry and monthly transaction logs.',
        imageUrl: '/assets/aistudio/New_Doc_12-18-2026_14.30_1_99ef9890.jpg',
      },
      {
        title: 'Reports & Analytics',
        caption: 'Monthly reports, category breakdown, budget versus actual and savings trends.',
        imageUrl: '/assets/aistudio/New_Doc_12-18-2026_14.30_2_911e3444.jpg',
      },
      {
        title: 'Wealth & Future Savings Planner',
        caption: 'Financial savings projections, FD and RD planning.',
        imageUrl: '/assets/aistudio/New_Doc_12-18-2026_14.30_3_9c9e3e43.jpg',
      },
    ],
    liveUrl: 'https://smart-budget-system-610340728630.asia-southeast1.run.app/',
    repoUrl: 'https://github.com/HarithaNarayanasamy/SmartBudget-AI-System',
  },
  {
    id: 'proj-financial-live',
    title: 'Financial Application – Live Project',
    category: 'api',
    categoryLabel: 'Enterprise & API',
    icon: 'briefcase',
    summary:
      'Contributed to enterprise financial applications involving two web applications and one mobile application.',
    architectureOverview:
      'Production enterprise financial suite built on .NET Framework, Angular, REST APIs, and MySQL, supported by stored procedures and Python automation scripts.',
    role: 'Software Developer – .NET Full Stack / Android',
    technologies: ['.NET Framework', 'Angular', 'MySQL', 'REST APIs', 'Python'],
    deliverables: [
      'Developed new application features.',
      'Implemented payment-related functionality.',
      'Integrated REST APIs.',
      'Worked with MySQL and stored procedures.',
      'Resolved production and database issues.',
      'Supported application maintenance and enhancements.',
    ],
  },
  {
    id: 'proj-ai-content-validation',
    title: 'AI-Driven Product Content Validation System',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    icon: 'cpu',
    summary:
      'Developed a Python-based solution to automate validation of AI-generated versus manually created product content within ERP catalog data.',
    architectureOverview:
      'Automated Python validation pipeline designed to compare, verify, and audit AI-generated product catalog entries against manually curated ERP records.',
    role: 'Developer',
    technologies: ['Python', 'AI-assisted content validation', 'ERP data'],
    deliverables: [
      'Automated comparison of AI-generated and manually created product content.',
      'Streamlined content quality verification across ERP catalog records.',
    ],
  },
  {
    id: 'proj-xirr-engine',
    title: 'XIRR Financial Calculation Engine',
    category: 'api',
    categoryLabel: 'Financial Data',
    icon: 'database',
    summary:
      'Developed a Python application to perform XIRR calculations using financial data stored in MongoDB.',
    architectureOverview:
      'Data-driven Python financial computation engine querying cash-flow records from MongoDB to calculate Extended Internal Rate of Return (XIRR).',
    role: 'Developer',
    technologies: ['Python', 'MongoDB', 'Financial Calculations'],
    deliverables: [
      'Integrated MongoDB cash-flow datasets with Python financial computation logic.',
      'Implemented accurate XIRR calculation workflows for financial analysis.',
    ],
  },
  {
    id: 'proj-survey-app',
    title: 'AI-Enabled Survey Management Application',
    category: 'fullstack',
    categoryLabel: 'Web Application',
    icon: 'code',
    summary:
      'Built and deployed a survey management web application for member data collection.',
    architectureOverview:
      'Web-based survey management solution built with Lovable and backed by Supabase for structured member data collection.',
    role: 'Developer',
    technologies: ['Lovable', 'Supabase'],
    deliverables: [
      'Built and deployed a responsive survey management web application.',
      'Configured Supabase persistence for structured member data collection.',
    ],
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'cert-ms-copilot',
    title: 'Accelerate AI-assisted development by using GitHub Copilot',
    issuer: 'Microsoft Learn',
    platform: 'microsoft',
    platformLabel: 'Microsoft',
    credentialType: 'Microsoft Applied Skills',
    highlights: ['Microsoft Applied Skills', 'GitHub Copilot'],
    featured: true,
    verificationUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/HarithaNarayanasamy-4295/AB9E6BDB3E3B0D52?sharingId=48CF848F814C7AC2',
  },
  {
    id: 'cert-hr-swe-intern',
    title: 'Software Engineer Intern',
    issuer: 'HackerRank',
    platform: 'hackerrank',
    platformLabel: 'HackerRank',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/85f10a445c75',
  },
  {
    id: 'cert-hr-angular-int',
    title: 'Angular (Intermediate)',
    issuer: 'HackerRank',
    platform: 'hackerrank',
    platformLabel: 'HackerRank',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/994a6c1d1c0b',
  },
  {
    id: 'cert-hr-sql-basic',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    platform: 'hackerrank',
    platformLabel: 'HackerRank',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/fc8cd7c0c8f6',
  },
  {
    id: 'cert-hr-sql-int',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    platform: 'hackerrank',
    platformLabel: 'HackerRank',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/9e57422db08f',
  },
  {
    id: 'cert-hr-rest-api',
    title: 'REST API (Intermediate)',
    issuer: 'HackerRank',
    platform: 'hackerrank',
    platformLabel: 'HackerRank',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/3de45031b549',
  },
  {
    id: 'cert-hr-problem-solving',
    title: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    platform: 'hackerrank',
    platformLabel: 'HackerRank',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/9e9aa26d83d7',
  },
  {
    id: 'cert-gl-python',
    title: 'Python Fundamentals',
    issuer: 'Great Learning',
    platform: 'greatlearning',
    platformLabel: 'Great Learning',
    verificationUrl: 'https://www.mygreatlearning.com/certificate/JSDWREZX?referrer_code=GLVZHD27H-FKE',
  },
  {
    id: 'cert-gl-excel',
    title: 'Excel for Beginners',
    issuer: 'Great Learning',
    platform: 'greatlearning',
    platformLabel: 'Great Learning',
    verificationUrl: 'https://www.mygreatlearning.com/certificate/DWTYEANJ?referrer_code=GLVZHD27H-FKE',
  },
  {
    id: 'cert-qtree-dotnet',
    title: '.NET Full Stack Development – Qtree',
    issuer: 'Qtree',
    platform: 'qtree',
    platformLabel: 'Qtree',
  },
];

export const CONTACT_DATA: ContactData = {
  sectionNumber: '06',
  title: "Let's Connect",
  subtitle:
    'I am actively looking for opportunities as a .NET Full Stack Developer. Feel free to connect with me for professional opportunities, collaborations or discussions.',
  name: 'Haritha L N',
  email: 'lharithan@gmail.com',
  location: 'Bangalore, India',
  resumeUrl: '/assets/aistudio/Haritha_Resume_c4754c16.pdf',
  resumeFileName: 'Haritha_LN_Resume.pdf',
  socialLinks: [
    {
      label: 'Email',
      platform: 'email',
      url: 'mailto:lharithan@gmail.com',
      handle: 'lharithan@gmail.com',
      subtitle: 'Direct email inquiry',
      isExternal: false,
    },
    {
      label: 'GitHub',
      platform: 'github',
      url: 'https://github.com/HarithaNarayanasamy',
      handle: 'HarithaNarayanasamy',
      subtitle: 'Code repositories',
      isExternal: true,
    },
    {
      label: 'LinkedIn',
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/haritha-l-n-4b581b346/',
      handle: 'Haritha L N',
      subtitle: 'Professional profile',
      isExternal: true,
    },
    {
      label: 'Salesforce Trailblazer',
      platform: 'salesforce',
      url: 'https://www.salesforce.com/trailblazer/harithaln',
      handle: 'harithaln',
      subtitle: 'Trailblazer profile',
      isExternal: true,
    },
    {
      label: 'Microsoft Learn',
      platform: 'microsoft',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/HarithaNarayanasamy-4295/AB9E6BDB3E3B0D52?sharingId=48CF848F814C7AC2',
      handle: 'HarithaNarayanasamy-4295',
      subtitle: 'Verified credentials',
      isExternal: true,
    },
  ],
};
