export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  stack: string[];
}

export interface ProjectItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface EducationItem {
  index: string;
  institution: string;
  degree: string;
  period: string;
  detail: string;
  location?: string;
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  period: string;
}

export interface ApproachItem {
  index: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Shashank Mishra',
  role: 'Frontend & Full-Stack Developer',
  status: 'Open to frontend & full-stack roles',
  headline: 'Frontend engineer building travel booking and enterprise web systems',
  bio: 'Frontend Developer with hands-on full-stack experience shipping responsive, high-performance applications with Next.js, React, TypeScript, and Tailwind CSS. Proven track record leading travel-tech booking architectures, enterprise finance and CRM workflows, and third-party payment and map integrations.',
  email: 'shashankmishra3082000@gmail.com',
  phone: '+91-8299121266',
  phoneHref: 'tel:+918299121266',
  githubUrl: 'https://github.com/Shanky31',
  githubHandle: 'github.com/Shanky31',
  linkedinUrl: 'https://www.linkedin.com/in/shanky31/',
  linkedinHandle: 'linkedin.com/in/shanky31',
  resumePdfUrl:
    'https://drive.google.com/file/d/1WZ6tAy78fqxE38g1JBOrF1ThR-u7NpZk/view?usp=drivesdk',
};

export const IMPACT_METRICS = [
  {
    value: '+25%',
    label: 'Operational efficiency',
    context: 'Automated CRM lead & property workflows',
  },
  {
    value: '+15%',
    label: 'Conversion rate lift',
    context: 'Responsive React & TypeScript UI',
  },
  {
    value: '-35%',
    label: 'Manual QA cycles',
    context: 'Selenium IDE & Mocha test suites',
  },
  {
    value: '8.75/10',
    label: 'B.Tech CSE GPA',
    context: 'Raj Kumar Goel Institute of Technology',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vgs-holidays',
    role: 'Frontend Developer',
    company: 'V.G.S Holidays Pvt. Ltd.',
    period: 'Jun 2025 – Present',
    summary:
      'Leading frontend architecture for a scalable travel-tech booking platform built from scratch.',
    highlights: [
      {
        label: 'Booking workflows',
        detail:
          'Engineered end-to-end flows across Flights, Hotels, and Holiday Packages, including multi-city flight search, seat selection maps, dynamic room combination pricing, and unified checkout.',
      },
      {
        label: 'API & payments',
        detail:
          'Integrated RESTful APIs via Axios for real-time inventory synchronization, connected Razorpay for payment processing, and embedded Google Maps for interactive property previews.',
      },
      {
        label: 'Engineering workflow',
        detail:
          'Used Claude Code, OpenAI Codex, and Antigravity to automate boilerplate generation, conduct code reviews, and refactor complex client-side state logic.',
      },
      {
        label: 'SEO & Core Web Vitals',
        detail:
          'Improved Core Web Vitals and search rankings by implementing dynamic sitemaps, structured JSON-LD schema, bottom sheets, and skeleton loaders.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Axios', 'Razorpay', 'Google Maps'],
  },
  {
    id: 'scizers-fullstack',
    role: 'Full Stack Web Developer',
    company: 'Scizers IoT Private Limited',
    period: 'Sep 2024 – May 2025',
    summary:
      'Built internal finance automation and enterprise real-estate CRM applications across staging and production.',
    highlights: [
      {
        label: 'Finance management system',
        detail:
          'Automated end-to-end fund approvals, enabling expense and invoice uploads with hierarchical multi-level approvals and automated routing to accounts for payment clearance.',
      },
      {
        label: 'Enterprise CRM',
        detail:
          'Contributed to a real-estate sales CRM using React.js, Ant Design, TypeScript, and UmiJS.',
      },
      {
        label: 'Operational efficiency',
        detail:
          'Improved operational efficiency by 25% through automated lead tracking, email generation, and dynamic property assignment workflows.',
      },
      {
        label: 'Delivery & CI/CD',
        detail:
          'Managed Git repositories, conducted code reviews, and maintained CI/CD deployment pipelines across staging and production environments.',
      },
    ],
    stack: ['React.js', 'TypeScript', 'Ant Design', 'UmiJS', 'Node.js', 'CI/CD'],
  },
  {
    id: 'scizers-intern',
    role: 'Web Development Intern',
    company: 'Scizers IoT Private Limited',
    period: 'Mar 2024 – Aug 2024',
    summary:
      'Delivered conversion-focused interfaces, a shared component library, and automated UI test coverage.',
    highlights: [
      {
        label: 'Conversion & order value',
        detail:
          'Built responsive user interfaces with React and TypeScript, resulting in a 15% increase in conversion rates and a 20% increase in average order value.',
      },
      {
        label: 'Component library',
        detail:
          'Created a reusable Ant Design component library, improving UI consistency and cutting standard feature development time by 25%.',
      },
      {
        label: 'Automated testing',
        detail:
          'Wrote automated UI test suites using Selenium IDE and Mocha, reducing manual QA testing verification cycles by 35%.',
      },
    ],
    stack: ['React', 'TypeScript', 'Ant Design', 'Selenium IDE', 'Mocha'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    title: 'Legal Portfolio & Digital Archive',
    subtitle: 'Freelance client project · Associate Advocate',
    description:
      'Portfolio and publication archive built with Next.js App Router and Three.js, keeping initial page loads fast by isolating 3D animations and client-side hydration to leaf-level components.',
    highlights: [
      'REST API in Express and MongoDB for managing and searching legal publications',
      'Real-time category filtering and full-text search across archived documents',
      'Leaf-level client hydration boundary for Three.js and Framer Motion',
    ],
    stack: ['Next.js', 'MongoDB', 'Express', 'Three.js', 'Framer Motion'],
    liveUrl: 'https://monika-portfolio-bfgh.vercel.app/',
  },
  {
    index: '02',
    title: 'SpotClone — Music Platform',
    subtitle: 'Full-stack web application',
    description:
      'Role-based music streaming platform separating standard listener accounts from artist management dashboards with JWT and HTTP-only cookie authentication.',
    highlights: [
      'Secure role-based auth with JWT and HTTP-only cookies',
      'ImageKit CDN integration for optimized audio and cover art delivery',
      'Skeleton loading states to maintain responsive UI transitions',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS'],
    liveUrl: 'https://spotifyclonebasic.vercel.app/',
    repoUrl: 'https://github.com/Shanky31/SpotClone-Frontend',
  },
  {
    index: '03',
    title: 'Weather Forecaster',
    subtitle: 'Dynamic weather web application',
    description:
      'Responsive weather dashboard delivering real-time atmospheric conditions, multi-day forecasts, and location search.',
    highlights: [
      'Live weather data fetching with clean error and loading states',
      'Adaptive layout for desktop and mobile viewports',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'REST API'],
    liveUrl: 'https://weatherapp3108.netlify.app/',
    repoUrl: 'https://github.com/Shanky31/Weather-App',
  },
  {
    index: '04',
    title: 'Music Page',
    subtitle: 'Interactive music showcase · Next.js',
    description:
      'Interactive Next.js music showcase designed for structured track browsing and low-latency navigation.',
    highlights: [
      'Component-driven Next.js architecture with Tailwind CSS',
      'Deployed on Vercel with fast static and client transitions',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://music-page-nu.vercel.app/',
    repoUrl: 'https://github.com/Shanky31/Music-Page',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'Python', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend technologies',
    items: ['Next.js', 'React.js', 'Zustand', 'Redux Toolkit', 'Tailwind CSS', 'Ant Design', 'Material-UI'],
  },
  {
    id: 'backend',
    title: 'Backend & databases',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'Axios', 'MongoDB', 'MySQL', 'JSON Payload Parsing'],
  },
  {
    id: 'tools',
    title: 'Developer & AI tools',
    items: ['Claude Code', 'OpenAI Codex', 'Antigravity', 'VS Code', 'Git', 'GitHub', 'Vercel', 'Postman', 'Jenkins'],
  },
  {
    id: 'testing',
    title: 'Testing & leadership',
    items: ['Technical Leadership', 'Code Reviews', 'Architecture Design', 'Selenium IDE', 'Mocha', 'Webpack', 'Vite', 'SEO', 'Core Web Vitals'],
  },
];

export const APPROACH_ITEMS: ApproachItem[] = [
  {
    index: '01',
    title: 'Agile delivery',
    description: 'Iterative sprint execution with clear scope boundaries and predictable production releases.',
  },
  {
    index: '02',
    title: 'Version control',
    description: 'Structured branching, clean commit history, and thorough peer code reviews across teams.',
  },
  {
    index: '03',
    title: 'Quality assurance',
    description: 'Automated UI test suites with Selenium IDE and Mocha to catch regressions before release.',
  },
  {
    index: '04',
    title: 'Performance first',
    description: 'Optimizing Core Web Vitals, bundle boundaries, skeleton states, and structured JSON-LD SEO.',
  },
  {
    index: '05',
    title: 'Responsive systems',
    description: 'Consistent spacing, keyboard focus states, and mobile-first layouts across every viewport.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    index: '01',
    institution: 'Raj Kumar Goel Institute of Technology',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Jul 2020 – Jul 2024',
    detail: 'GPA: 8.75 / 10',
    location: 'Ghaziabad, UP',
  },
  {
    index: '02',
    institution: 'Lucknow Public College',
    degree: 'Class XII (Senior Secondary)',
    period: 'Jul 2018 – Jun 2019',
    detail: '78.80%',
    location: 'Lucknow, UP',
  },
  {
    index: '03',
    institution: 'Lucknow Public College',
    degree: 'Class X (Secondary)',
    period: 'Jul 2016 – Jun 2017',
    detail: '84.17%',
    location: 'Lucknow, UP',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    title: 'MERN Stack Certification',
    issuer: 'CodeHelp',
    period: 'Dec 2022 – Jul 2023',
  },
  {
    index: '02',
    title: 'Summer Training in MERN',
    issuer: 'Brain Mentors',
    period: 'Jun 2023 – Aug 2023',
  },
  {
    index: '03',
    title: 'Programming with JavaScript',
    issuer: 'Meta / Coursera',
    period: 'Mar 2023 – Apr 2023',
  },
  {
    index: '04',
    title: 'Introduction to Java',
    issuer: 'Coding Ninjas',
    period: 'Dec 2021 – Jan 2022',
  },
];
