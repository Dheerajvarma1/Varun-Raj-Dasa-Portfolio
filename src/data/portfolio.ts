export interface PortfolioProject {
  id: string
  title: string
  subtitle: string
  category: 'Repository Study' | 'Interactive Web' | 'Java & OOP' | 'Spring & SQL'
  kind: 'Technical Study' | 'Portfolio Build'
  year: string
  role: string
  summary: string
  stack: string[]
  metrics: { label: string; value: string; progress: number }[]
  architecture: {
    challenge: string
    solution: string
    impact: string
  }
  accent: string
  demoSnippet: string
  repoUrl: string
  liveUrl: string
}

export interface TimelineEntry {
  id: string
  period: string
  role: string
  company: string
  location: string
  type: string
  summary: string
  highlights: string[]
  stack: string[]
}

export interface CertificationGroup {
  id: string
  issuer: string
  badgeCode: string
  items: string[]
}

export interface SkillGroup {
  id: string
  label: string
  description: string
  skills: { name: string; level: number; note: string }[]
}

export const PROFILE = {
  name: 'Varun Raj Dasa',
  initials: 'VRD',
  portraitUrl: '/images/varun-hero.jpg',
  handle: '@dasavarunraj-sudo',
  title: 'Computer Science Engineering Student · Aspiring Full-Stack Developer',
  heroHeadline: ['Composing', 'clean code', '& tactile web craft.'],
  heroSubcopy:
    'First-year B.Tech Computer Science Engineering student at Anurag University building strong foundations in Java, Python, C++, full-stack architecture, generative AI, and cloud platforms.',
  location: 'Boduppal, Hyderabad, Telangana',
  timezone: 'Asia/Kolkata',
  availability: 'Seeking Internships & Collaborative Tech Projects',
  email: 'dasavarunraj@gmail.com',
  phone: '7981909823',
  github: 'https://github.com/dasavarunraj-sudo',
  linkedin: 'https://www.linkedin.com/in/varun-raj-dasa-9a985b455/',
  metrics: [
    { label: 'Degree Track', value: 'B.Tech CSE', detail: 'Anurag University · Year 1' },
    { label: 'Core Languages', value: 'Java / Py / C++', detail: 'OOP, logic & web fundamentals' },
    { label: 'AI & Cloud', value: '4 Vendors', detail: 'NVIDIA, Anthropic, OpenAI, Azure' },
    { label: 'Repo Studies', value: '3 Systems', detail: 'Full-stack & DB architecture' },
  ],
} as const

export const TECH_STACK_MARQUEE = [
  { name: 'Java', note: 'Object-oriented programming, class design, JDBC persistence, and backend application logic.' },
  { name: 'Python', note: 'Problem solving, scripting, and foundational AI / LLM exploration.' },
  { name: 'C++', note: 'Core programming fundamentals, algorithms, and memory-aware logic.' },
  { name: 'HTML & CSS', note: 'Semantic markup, responsive layouts, and structured UI styling.' },
  { name: 'Spring Boot & MVC', note: 'Studied layered backend services, Spring Data JPA, and Hibernate persistence.' },
  { name: 'PostgreSQL & Derby', note: 'Relational schema design, ER modeling, SQL queries, and JDBC integration.' },
  { name: 'Angular', note: 'Studied component-driven frontend integration with Spring Boot APIs.' },
  { name: 'Generative AI & LLMs', note: 'NVIDIA NCA-GENL & NCA-AMAD certified; exploring agents and workflows.' },
  { name: 'Microsoft Azure', note: 'Microsoft Certified: Azure Fundamentals (AZ-900) & Azure AI (AI-901).' },
  { name: 'React & Three.js', note: 'Interactive 3D musical instruments and responsive UI built with shadcn/ui.' },
]

export const CAPABILITIES = [
  {
    id: 'languages',
    eyebrow: '01 / CORE PROGRAMMING',
    title: 'Java, Python & C++ Foundations',
    description:
      'Building strong algorithmic thinking, object-oriented architecture, domain entity separation, and clean application logic.',
    tags: ['Java', 'Python', 'C++', 'OOP'],
  },
  {
    id: 'fullstack',
    eyebrow: '02 / FULL-STACK & DATABASES',
    title: 'Web Technologies & Relational Persistence',
    description:
      'Connecting HTML/CSS and modern frontend interfaces with Spring Boot concepts, JDBC/JPA data layers, and PostgreSQL/MySQL schemas.',
    tags: ['HTML', 'CSS', 'Spring Boot', 'PostgreSQL'],
  },
  {
    id: 'ai',
    eyebrow: '03 / AI & LLM CREDENTIALS',
    title: 'Generative AI, Agents & Prompt Systems',
    description:
      'Certified by NVIDIA (NCA-GENL, NCA-AMAD) with Anthropic Claude Academy and OpenAI Academy pathway completions.',
    tags: ['Generative AI', 'LLMs', 'Agents', 'AI-901'],
  },
  {
    id: 'cloud',
    eyebrow: '04 / CLOUD & INTERACTIVE 3D',
    title: 'Cloud Fundamentals & Tactile Web UI',
    description:
      'Microsoft Certified Azure Fundamentals (AZ-900) paired with creative interactive web experiments like 3D WebGL instruments.',
    tags: ['Azure AZ-900', 'Cloud', 'Three.js', 'shadcn/ui'],
  },
]

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'library-management-study',
    title: 'Library Management System',
    subtitle: 'Open-source technical study · Java, JDBC & Derby',
    category: 'Java & OOP',
    kind: 'Technical Study',
    year: 'Study',
    role: 'Technical Repository Analysis',
    summary:
      'Reviewed a Java library application organized around object-oriented analysis and design, separating domain entities from the user interface with JDBC-backed persistence.',
    stack: ['Java', 'JDBC', 'Java DB (Derby)', 'OOP', 'Class Diagrams'],
    metrics: [
      { label: 'Domain Workflows', value: '4 Roles', progress: 92 },
      { label: 'Persistence Layer', value: 'JDBC / Derby', progress: 90 },
      { label: 'Design Artifacts', value: 'Class + Schema', progress: 95 },
    ],
    architecture: {
      challenge:
        'Understanding how multi-role desktop/enterprise Java applications keep business logic cleanly decoupled from UI views and SQL calls.',
      solution:
        'Examined role-based workflows across borrowers, checkout clerks, librarians, and administrators—including catalog search, book holds, check-out/check-in, renewals, fine handling, and borrower records.',
      impact:
        'Strengthened practical understanding of class diagrams, relational schema design, and clean JDBC data-access separation.',
    },
    accent: 'from-neutral-500/20 via-neutral-400/10 to-white/15',
    demoSnippet: `// Domain entity & JDBC separation pattern studied
public interface BookRepository {
  Optional<BookRecord> findByIsbn(String isbn);
  void recordCheckout(String memberId, String bookId, LocalDate due);
}`,
    repoUrl: 'https://github.com/harismuneer/Library-Management-System-JAVA',
    liveUrl: '/work',
  },
  {
    id: 'ecommerce-spring-study',
    title: 'E-Commerce Web Application',
    subtitle: 'Open-source technical study · Spring Boot & PostgreSQL',
    category: 'Spring & SQL',
    kind: 'Technical Study',
    year: 'Study',
    role: 'Backend Architecture Study',
    summary:
      'Studied a backend-focused e-commerce application using Spring Boot services, Spring MVC/Spring Data JPA for application and data layers, JSP/CSS views, and PostgreSQL persistence.',
    stack: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'JSP', 'CSS', 'PostgreSQL'],
    metrics: [
      { label: 'Architecture', value: 'MVC + JPA', progress: 94 },
      { label: 'Database', value: 'PostgreSQL', progress: 92 },
      { label: 'Diagrams Reviewed', value: 'ER + Data-Flow', progress: 96 },
    ],
    architecture: {
      challenge:
        'Tracing how HTTP requests, authentication state, and relational database transactions flow cleanly across layered Spring web apps.',
      solution:
        'Reviewed the authentication login flow, relational entity relationships, Spring Data JPA repositories, and ER/data-flow diagrams organizing backend responsibilities.',
      impact:
        'Built clear mental models for structuring full-stack web applications from relational database tables to server-rendered views.',
    },
    accent: 'from-zinc-400/20 via-neutral-600/10 to-zinc-200/15',
    demoSnippet: `@Service
public class OrderService {
  // Spring Data JPA repository + transactional boundary
  public OrderSummary placeOrder(CartRequest req) {
    return orderRepo.save(OrderMapper.toEntity(req));
  }
}`,
    repoUrl: 'https://github.com/gaurabhkr/E-Commerce',
    liveUrl: '/work',
  },
  {
    id: 'smartmart-platform-study',
    title: 'SmartMart Full-Stack Platform',
    subtitle: 'Open-source technical study · Angular & Spring Boot',
    category: 'Repository Study',
    kind: 'Technical Study',
    year: 'Study',
    role: 'Full-Stack System Study',
    summary:
      'Analyzed a full-stack shopping platform pairing an Angular + Angular Material frontend with Spring Boot/Hibernate backend services and MySQL/PostgreSQL.',
    stack: ['Angular', 'Angular Material', 'Spring Boot', 'Hibernate', 'MySQL / PostgreSQL'],
    metrics: [
      { label: 'Frontend Stack', value: 'Angular UI', progress: 91 },
      { label: 'ORM & Services', value: 'Hibernate', progress: 90 },
      { label: 'Feature Scope', value: 'End-to-End', progress: 95 },
    ],
    architecture: {
      challenge:
        'Seeing how modern decoupled SPAs coordinate rich commerce workflows, invoicing, and operational telemetry with Java backend microservices.',
      solution:
        'Explored product catalog browsing, cart & wishlist state, order and invoice generation, payment integration, customer-support chatbot hooks, application logging, and traffic analytics.',
      impact:
        'Connected frontend state management concepts directly to backend ORM persistence and operational observability.',
    },
    accent: 'from-stone-400/20 via-neutral-700/10 to-white/15',
    demoSnippet: `// Analyzed Angular -> Spring Boot REST contract
GET /api/v1/catalog?category=featured
POST /api/v1/orders/checkout -> { invoiceId, status }`,
    repoUrl: 'https://github.com/Rohith2201/SmartMart',
    liveUrl: '/work',
  },
  {
    id: 'monochrome-music-portfolio',
    title: 'Interactive 3D Music Portfolio',
    subtitle: 'Original build · React, Three.js, shadcn/ui & Web Audio',
    category: 'Interactive Web',
    kind: 'Portfolio Build',
    year: '2026',
    role: 'Creator & Developer',
    summary:
      'A black-and-white multi-page portfolio themed around guitars and pianos—featuring a playable 3D grand keybed, pluckable 3D guitar strings, CC0 GLTF piano rendering, and Web Audio synthesis.',
    stack: ['React 19', 'TypeScript', 'Three.js', 'Tailwind CSS', 'shadcn/ui', 'Web Audio'],
    metrics: [
      { label: 'Interactive Pages', value: '5 Routes', progress: 100 },
      { label: '3D Instruments', value: 'Guitar + Piano', progress: 98 },
      { label: 'Animation FPS', value: '60 fps', progress: 96 },
    ],
    architecture: {
      challenge:
        'Combining full-stack developer portfolio polish with interactive 3D musical instruments and accessible UI primitives in a strict black-and-white aesthetic.',
      solution:
        'Integrated React Three Fiber scenes (CC0 grand piano GLTF + custom animated guitar strings + playable 17-key 3D piano) with Framer Motion transitions and shadcn/ui components.',
      impact:
        'Demonstrates interactive frontend engineering, WebGL state synchronization, and responsive UI craft across desktop and mobile.',
    },
    accent: 'from-zinc-300/20 via-zinc-600/10 to-neutral-200/15',
    demoSnippet: `export function playGuitarString(freq: number) {
  // Real-time Web Audio plucked harmonic synthesis
  filter.frequency.exponentialRampToValueAtTime(520, now + 0.75);
}`,
    repoUrl: 'https://github.com/dasavarunraj-sudo',
    liveUrl: '/lab',
  },
]

export const CERTIFICATIONS: CertificationGroup[] = [
  {
    id: 'nvidia',
    issuer: 'NVIDIA',
    badgeCode: 'AI & LLM',
    items: [
      'NVIDIA-Certified Associate — Generative AI LLM (NCA-GENL)',
      'NVIDIA-Certified Associate — AI Model and Application Development (NCA-AMAD)',
      'NVIDIA DLI Generative AI / LLM Course-Completion Credentials',
    ],
  },
  {
    id: 'anthropic',
    issuer: 'Anthropic',
    badgeCode: 'Claude Academy',
    items: [
      'Claude 101 & Claude Code 101 Learning Badges',
      'Claude Platform 101',
      'AI Fluency: Framework and Foundations',
    ],
  },
  {
    id: 'openai',
    issuer: 'OpenAI',
    badgeCode: 'OpenAI Academy',
    items: [
      'AI Foundations & Applied AI Foundations',
      'Agents and Workflows Pathway Completion',
      'Foundations Pathway Completion',
    ],
  },
  {
    id: 'microsoft',
    issuer: 'Microsoft',
    badgeCode: 'Azure Certified',
    items: [
      'Microsoft Certified: Azure Fundamentals (AZ-900)',
      'Microsoft Certified: Azure AI Fundamentals (AI-901)',
    ],
  },
]

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'edu-anurag',
    period: 'First Year — Currently Pursuing',
    role: 'B.Tech in Computer Science & Engineering',
    company: 'Anurag University',
    location: 'Hyderabad, Telangana',
    type: 'Education',
    summary:
      'Building a rigorous engineering foundation in programming, object-oriented software design, web technologies, and relational database concepts.',
    highlights: [
      'Core focus on Java, Python, C++, HTML, and CSS alongside OOP and application logic.',
      'Seeking software engineering internships to apply academic fundamentals to real collaborative products.',
    ],
    stack: ['Java', 'Python', 'C++', 'HTML', 'CSS', 'OOP'],
  },
  {
    id: 'certs-ai-cloud',
    period: 'Certifications & Pathways',
    role: 'Generative AI, LLM & Cloud Credentials',
    company: 'NVIDIA · Anthropic · OpenAI · Microsoft',
    location: 'Verified Credentials',
    type: 'Certifications',
    summary:
      'Completed industry-recognized certification tracks spanning cloud computing fundamentals, generative AI architectures, and agentic workflows.',
    highlights: [
      'Earned NVIDIA-Certified Associate credentials in Generative AI LLMs (NCA-GENL) and AI Model/App Development (NCA-AMAD).',
      'Certified in Microsoft Azure Fundamentals (AZ-900) and Azure AI Fundamentals (AI-901), plus Anthropic Claude Academy and OpenAI Academy badges.',
    ],
    stack: ['NCA-GENL', 'NCA-AMAD', 'AZ-900', 'AI-901', 'Claude Academy', 'OpenAI Academy'],
  },
  {
    id: 'studies-repos',
    period: 'Technical Architecture Studies',
    role: 'Open-Source Full-Stack Repository Analyses',
    company: 'Java · Spring Boot · Angular · PostgreSQL',
    location: 'GitHub Study Track',
    type: 'Technical Study',
    summary:
      'Conducted structured code and architecture reviews of public repositories to understand enterprise layering, ORM persistence, and multi-role workflows.',
    highlights: [
      'Analyzed Library Management System (Java/JDBC/Derby), E-Commerce Web App (Spring Boot/MVC/JPA/PostgreSQL), and SmartMart (Angular/Spring Boot/Hibernate).',
      'Studied ER diagrams, data-flow diagrams, login flows, and decoupled domain entities.',
    ],
    stack: ['Spring Boot', 'Spring MVC', 'Hibernate', 'JDBC', 'PostgreSQL', 'Angular'],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages & Web',
    description: 'Core programming languages and web fundamentals from coursework and practice.',
    skills: [
      { name: 'Java & OOP Design', level: 84, note: 'Object-oriented analysis, classes, JDBC & Spring studies' },
      { name: 'Python', level: 82, note: 'Core scripting, problem solving & AI foundations' },
      { name: 'C++', level: 78, note: 'Structured programming & algorithmic fundamentals' },
      { name: 'HTML & CSS', level: 86, note: 'Responsive layouts, semantic structure & modern styling' },
    ],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Studies',
    description: 'Database-backed architecture patterns studied across open-source codebases.',
    skills: [
      { name: 'Full-Stack Fundamentals', level: 80, note: 'Client-server flows, login logic & application layering' },
      { name: 'Spring Boot / MVC / JPA', level: 74, note: 'Studied repository/service separation and ORM models' },
      { name: 'Relational DBs (PostgreSQL / Derby)', level: 76, note: 'ER diagrams, schemas, JDBC & SQL persistence' },
      { name: 'Interactive React & 3D Web', level: 82, note: 'Component UI with shadcn/ui, Framer Motion & Three.js' },
    ],
  },
  {
    id: 'ai-cloud',
    label: 'AI & Cloud',
    description: 'Certified learning across generative AI, LLMs, agents, and cloud platforms.',
    skills: [
      { name: 'Generative AI & LLMs', level: 86, note: 'NVIDIA NCA-GENL & NCA-AMAD certified foundations' },
      { name: 'AI Agents & Workflows', level: 84, note: 'Anthropic Claude Academy & OpenAI Academy badges' },
      { name: 'Microsoft Azure (AZ-900)', level: 82, note: 'Cloud concepts, core services & security' },
      { name: 'Azure AI (AI-901)', level: 83, note: 'Machine learning, NLP & responsible AI workloads' },
    ],
  },
]

export const ENGINEERING_PRINCIPLES = [
  {
    id: 'p1',
    title: 'Learn systems by dissecting real architectures',
    content:
      'Studying open-source codebases from ER diagrams to JDBC/JPA data layers clarifies how clean domain entities, UI separation, and database transactions work in production.',
  },
  {
    id: 'p2',
    title: 'Pair strong fundamentals with modern AI & Cloud tools',
    content:
      'Combining Java, Python, and C++ core fundamentals with certified cloud (Azure) and generative AI (NVIDIA, Anthropic, OpenAI) fluency accelerates practical problem solving.',
  },
  {
    id: 'p3',
    title: 'Build expressive, memorable user interfaces',
    content:
      'Software feels best when technical structure meets creative craft—whether through responsive shadcn/ui components, smooth animations, or interactive 3D instruments.',
  },
  {
    id: 'p4',
    title: 'Grow through internships & collaborative engineering',
    content:
      'Eager to contribute to collaborative teams, take feedback seriously, and turn foundational study into shipped full-stack features.',
  },
]
