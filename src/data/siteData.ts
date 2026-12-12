export type ServiceCategoryId =
  | 'svc-bpo'
  | 'svc-web'
  | 'svc-cloud'
  | 'svc-data'
  | 'svc-digital';

export interface SubServiceItem {
  name: string;
  detail: string;
}

export interface ServiceLine {
  id: ServiceCategoryId;
  number: string;
  title: string;
  shortDesc: string;
  summary: string;
  gradient: string;
  imageSrc: string;
  imageAlt: string;
  iconKey: 'headset' | 'code' | 'cloud' | 'data' | 'palette';
  items: SubServiceItem[];
  stack: string[];
}

export const HERO_BACKDROP_IMAGE = {
  src: '/src/assets/images/hero_enterprise_backdrop_1797070863124.jpg',
  alt: 'Modern glass-and-steel enterprise technology campus illuminated at dusk in deep indigo and magenta',
};

export interface InsightItem {
  id: string;
  anchor: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  actionLabel: string;
  scheduleOrMeta: string;
  highlights: string[];
  prefillService: string;
}

export interface CareerBenefit {
  id: string;
  title: string;
  description: string;
  iconKey: 'laptop' | 'briefcase' | 'trending' | 'users';
}

export interface JobOpening {
  id: string;
  title: string;
  location: 'Hybrid' | 'Remote';
  experience: string;
  field: 'Engineering' | 'Infrastructure' | 'Data & AI' | 'Operations';
  summary: string;
}

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  accentColor: string;
  quote: string;
}

export const HERO_METRICS = [
  { key: 'projects', value: 250, suffix: '+', label: 'Enterprise projects delivered' },
  { key: 'satisfaction', value: 98, suffix: '%', label: 'Verified client satisfaction' },
  { key: 'response', value: 15, suffix: ' min', label: 'Average SLA response time' },
  { key: 'support', value: 24, suffix: '/7', label: 'Global operations coverage' },
] as const;

export const SERVICES: ServiceLine[] = [
  {
    id: 'svc-bpo',
    number: '01',
    title: 'BPO Services',
    shortDesc: 'Trained support desks, QA audits & SLA-backed operations',
    summary:
      'Process outsourcing run by trained specialists with continuous quality audits, CRM integration, and strict SLA tracking.',
    gradient: 'linear-gradient(135deg, rgba(109, 60, 240, 0.85) 0%, rgba(22, 192, 232, 0.72) 100%)',
    imageSrc: '/src/assets/images/svc_bpo_operations_1797070863079.jpg',
    imageAlt: 'Global BPO and customer operations analysts collaborating inside a modern glass operations center',
    iconKey: 'headset',
    items: [
      {
        name: 'Customer support',
        detail: 'Voice, email, and live chat desks with CRM ticketing and CSAT reporting.',
      },
      {
        name: 'Data entry and processing',
        detail: 'OCR cleanup, document digitisation, and double-check quality assurance.',
      },
      {
        name: 'Back-office operations',
        detail: 'Order handling, invoicing reconciliation, and structured records management.',
      },
      {
        name: 'IT help desk',
        detail: 'L1 and L2 support, incident triage, and clean escalation to engineering.',
      },
      {
        name: 'Lead generation',
        detail: 'Outbound outreach, appointment setting, and structured lead qualification.',
      },
    ],
    stack: ['SLA Tracking', 'CRM Workflows', 'QA Audits', '24/7 Shifts'],
  },
  {
    id: 'svc-web',
    number: '02',
    title: 'Web & App Development',
    shortDesc: 'Full-stack web platforms, mobile apps & design systems',
    summary:
      'Dedicated product engineers who architect responsive, fast, and security-hardened web and mobile applications.',
    gradient: 'linear-gradient(135deg, rgba(255, 10, 92, 0.84) 0%, rgba(122, 47, 247, 0.78) 100%)',
    imageSrc: '/src/assets/images/svc_web_engineering_1797070863552.jpg',
    imageAlt: 'Software engineer building responsive web interfaces and architecture diagrams on dual monitors',
    iconKey: 'code',
    items: [
      {
        name: 'Websites and web apps',
        detail: 'React, Node.js, and headless CMS builds with search-ready markup.',
      },
      {
        name: 'Mobile apps',
        detail: 'Native Android, iOS, and cross-platform builds with Flutter or React Native.',
      },
      {
        name: 'UI/UX design',
        detail: 'Wireframes, interactive Figma prototypes, and scalable component systems.',
      },
      {
        name: 'API integration',
        detail: 'REST and GraphQL services, payment gateways, and third-party enterprise connectors.',
      },
    ],
    stack: ['React', 'Node.js', 'REST & GraphQL', 'Flutter', 'Figma'],
  },
  {
    id: 'svc-cloud',
    number: '03',
    title: 'Cloud & DevOps',
    shortDesc: 'Kubernetes orchestration, CI/CD & cloud resilience',
    summary:
      'Resilient multi-cloud infrastructure and automated delivery pipelines built to scale seamlessly under production load.',
    gradient: 'linear-gradient(135deg, rgba(14, 116, 144, 0.85) 0%, rgba(39, 211, 162, 0.72) 100%)',
    imageSrc: '/src/assets/images/svc_cloud_devops_1797070863424.jpg',
    imageAlt: 'Modern cloud data center aisle with dark server racks illuminated by subtle violet fiber accents',
    iconKey: 'cloud',
    items: [
      {
        name: 'CI/CD pipelines',
        detail: 'Automated build, regression testing, and zero-downtime release workflows.',
      },
      {
        name: 'Cloud setup',
        detail: 'AWS and Azure environments, VPCs, load balancers, and managed databases.',
      },
      {
        name: 'Containers and IaC',
        detail: 'Docker, Kubernetes clusters, Terraform modules, and Ansible provisioning.',
      },
      {
        name: 'Monitoring and security',
        detail: 'Prometheus and Grafana observability, log aggregation, backups, and hardening.',
      },
    ],
    stack: ['CI/CD', 'Kubernetes', 'Terraform', 'AWS & Azure', 'Prometheus'],
  },
  {
    id: 'svc-data',
    number: '04',
    title: 'Data & AI',
    shortDesc: 'ETL pipelines, BI dashboards, automation & LLM agents',
    summary:
      'Turn fragmented operational records into audited executive dashboards, automated workflows, and production AI assistants.',
    gradient: 'linear-gradient(135deg, rgba(49, 46, 129, 0.88) 0%, rgba(168, 85, 247, 0.78) 100%)',
    imageSrc: '/src/assets/images/svc_data_ai_1797070864100.jpg',
    imageAlt: 'Precision translucent glass prisms refracting indigo, violet, and magenta data light streams',
    iconKey: 'data',
    items: [
      {
        name: 'Data annotation and labelling',
        detail: 'Image, text, and audio training datasets with multi-tier reviewer verification.',
      },
      {
        name: 'Dashboards and reporting',
        detail: 'Power BI and Tableau executive views backed by clean SQL and ETL pipelines.',
      },
      {
        name: 'Process automation',
        detail: 'Python pipelines and RPA workflows that eliminate repetitive manual entry.',
      },
      {
        name: 'Chatbots',
        detail: 'Retrieval-grounded support assistants connected directly to your knowledge base.',
      },
    ],
    stack: ['Python', 'SQL & ETL', 'Power BI', 'RPA', 'LLM Systems'],
  },
  {
    id: 'svc-digital',
    number: '05',
    title: 'Digital & Creative',
    shortDesc: 'Technical SEO, editorial copywriting & brand systems',
    summary:
      'Content strategists, brand designers, and video editors who clarify your product story and grow measurable organic demand.',
    gradient: 'linear-gradient(135deg, rgba(236, 72, 153, 0.82) 0%, rgba(245, 158, 11, 0.75) 100%)',
    imageSrc: '/src/assets/images/svc_digital_creative_1797070864225.jpg',
    imageAlt: 'Digital design and media production studio with calibrated monitors and warm ambient glass walls',
    iconKey: 'palette',
    items: [
      {
        name: 'SEO and digital marketing',
        detail: 'Technical site audits, keyword strategy, and targeted acquisition campaigns.',
      },
      {
        name: 'Content writing',
        detail: 'Long-form engineering blogs, product messaging, and technical documentation.',
      },
      {
        name: 'Graphic design',
        detail: 'Visual identity systems, campaign creatives, and modular brand kits.',
      },
      {
        name: 'Video editing',
        detail: 'Product walkthroughs, launch films, and concise social cuts.',
      },
    ],
    stack: ['Technical SEO', 'Copywriting', 'Brand Kits', 'Motion & Video'],
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    id: 'events',
    anchor: 'ins-events',
    number: '01',
    category: 'Live Briefings & Meetups',
    title: 'Events',
    summary:
      'Executive roundtables, Kubernetes architecture clinics, and live product engineering showcases.',
    actionLabel: 'View upcoming events',
    scheduleOrMeta: 'Monthly Live Sessions · Virtual & Hybrid',
    highlights: [
      'Zero-Downtime Multi-Region Kubernetes Migrations — Architecture Clinic',
      'Automating L1/L2 Support Workflows with Grounded Knowledge Bases',
      'Cloud FinOps Workshop: Cutting Waste Without Slowing Releases',
    ],
    prefillService: 'Cloud & DevOps',
  },
  {
    id: 'blogs',
    anchor: 'ins-blogs',
    number: '02',
    category: 'Engineering Perspectives',
    title: 'Blogs',
    summary:
      'Deep-dive field notes from our principal engineers on DevOps pipelines, applied AI, and modern web architecture.',
    actionLabel: 'Read featured articles',
    scheduleOrMeta: 'Engineering Journal · Updated Bi-weekly',
    highlights: [
      'How We Reduced Production Deployment Times from 40 Minutes to 6 Minutes',
      'Designing Auditable ETL Pipelines That Finance and Engineering Both Trust',
      'Practical React & API Performance Budgets for Enterprise Dashboards',
    ],
    prefillService: 'Web & App Development',
  },
  {
    id: 'reports',
    anchor: 'ins-reports',
    number: '03',
    category: 'Research & Benchmarks',
    title: 'Analyst Reports',
    summary:
      'Independent industry benchmarks, cloud cost optimization studies, and enterprise SLA readiness guides.',
    actionLabel: 'Explore research reports',
    scheduleOrMeta: '2026 Enterprise Benchmark Series',
    highlights: [
      '2026 Cloud Infrastructure Cost Optimization & Kubernetes Sizing Study',
      'Enterprise BPO & Managed Help Desk SLA Performance Benchmark',
      'State of Applied LLM Automation in Mid-Market Operations',
    ],
    prefillService: 'Data & AI',
  },
];

export const CAREER_BENEFITS: CareerBenefit[] = [
  {
    id: 'hybrid',
    title: 'Hybrid or remote',
    description: 'Flexible work models structured around focused delivery and clear async communication.',
    iconKey: 'laptop',
  },
  {
    id: 'freshers',
    title: 'Freshers welcome',
    description: 'Dedicated mentor pairing on live production systems from your first month.',
    iconKey: 'briefcase',
  },
  {
    id: 'growth',
    title: 'Structured growth path',
    description: 'Transparent engineering and operations ladders tied to measurable craft.',
    iconKey: 'trending',
  },
  {
    id: 'culture',
    title: 'Collaborative culture',
    description: 'Low-ego teams where strong technical ideas win regardless of title.',
    iconKey: 'users',
  },
];

export const OPEN_POSITIONS: JobOpening[] = [
  {
    id: 'job-gte',
    title: 'Graduate Trainee Engineer',
    location: 'Hybrid',
    experience: 'Freshers',
    field: 'Engineering',
    summary: 'Join a mentored full-stack squad building TypeScript, React, and cloud services.',
  },
  {
    id: 'job-fs',
    title: 'Senior Full Stack Engineer',
    location: 'Remote',
    experience: '5+ years',
    field: 'Engineering',
    summary: 'Lead architecture and delivery for high-throughput enterprise web platforms and APIs.',
  },
  {
    id: 'job-devops',
    title: 'Cloud DevOps Specialist',
    location: 'Hybrid',
    experience: '3+ years',
    field: 'Infrastructure',
    summary: 'Manage Kubernetes clusters, Terraform IaC modules, and automated CI/CD pipelines.',
  },
  {
    id: 'job-ai',
    title: 'AI Data Specialist',
    location: 'Remote',
    experience: '2+ years',
    field: 'Data & AI',
    summary: 'Build SQL/Python ETL workflows, evaluation datasets, and retrieval-grounded agents.',
  },
  {
    id: 'job-bpo',
    title: 'BPO Operations Lead',
    location: 'Hybrid',
    experience: '4+ years',
    field: 'Operations',
    summary: 'Oversee multi-shift support desks, CSAT targets, QA audits, and client SLA reviews.',
  },
];

export const COMPANY_VALUES = [
  {
    title: 'Ownership',
    detail: 'We treat every release, incident, and roadmap milestone as our own product.',
  },
  {
    title: 'Transparency',
    detail: 'Written scopes, named technical leads, and weekly progress reporting with zero surprises.',
  },
  {
    title: 'Security first',
    detail: 'Least-privilege access, automated scanning, and hardened infrastructure by default.',
  },
  {
    title: 'Continuous learning',
    detail: 'Sustained investment in modern cloud, AI, and engineering fundamentals.',
  },
];

export const ABOUT_METRICS = [
  { value: '99.95%', label: 'Production Uptime' },
  { value: '50+', label: 'Global Enterprise Clients' },
  { value: '24/7', label: 'Dedicated SLA Support' },
  { value: '250+', label: 'Projects Shipped' },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    name: 'Aarav Mehta',
    role: 'Chief Technology Officer',
    company: 'FinNova',
    rating: 5,
    accentColor: '#7c3aed',
    quote:
      'TechBlitz rebuilt our payments reconciliation dashboard in six weeks. Sprint visibility was clear and every milestone shipped on schedule.',
  },
  {
    id: 'rev-2',
    name: 'Sophie Laurent',
    role: 'VP of Product',
    company: 'Brightcart',
    rating: 5,
    accentColor: '#ff0a5c',
    quote:
      'Their DevOps engineers cut our production deployment cycle from 40 minutes down to 6 minutes with zero-downtime rollouts.',
  },
  {
    id: 'rev-3',
    name: 'Daniel Okafor',
    role: 'Chief Operating Officer',
    company: 'ShipSwift',
    rating: 5,
    accentColor: '#0ea5e9',
    quote:
      'The managed BPO desk handles our 24/7 customer queue cleanly. CSAT rose across every region and escalations arrive fully documented.',
  },
  {
    id: 'rev-4',
    name: 'Priya Nair',
    role: 'Founder',
    company: 'LearnLoop',
    rating: 4,
    accentColor: '#f59e0b',
    quote:
      'Strong React Native engineering team. Even as we refined scope mid-project, code quality and release transparency remained consistently high.',
  },
  {
    id: 'rev-5',
    name: 'Marcus Webb',
    role: 'Head of Data',
    company: 'Atlas Retail',
    rating: 5,
    accentColor: '#10b981',
    quote:
      'Our executive Power BI dashboards finally reconcile directly with finance ledgers. The SQL and ETL pipelines run reliably every morning.',
  },
  {
    id: 'rev-6',
    name: 'Hana Sato',
    role: 'Marketing Director',
    company: 'Kitsu',
    rating: 5,
    accentColor: '#ec4899',
    quote:
      'Technical SEO fixes and focused product content doubled our qualified organic inbound leads within a single quarter.',
  },
  {
    id: 'rev-7',
    name: 'Rohan Kulkarni',
    role: 'Engineering Manager',
    company: 'Medisync',
    rating: 5,
    accentColor: '#6366f1',
    quote:
      'Their Kubernetes and Terraform foundation was modular and thoroughly documented, allowing our internal engineers to take ownership effortlessly.',
  },
  {
    id: 'rev-8',
    name: 'Emily Carter',
    role: 'Operations Manager',
    company: 'Northwind Logistics',
    rating: 5,
    accentColor: '#14b8a6',
    quote:
      'Their data processing team delivers fast turnaround with double-check QA that catches invoice discrepancies before settlement.',
  },
];
