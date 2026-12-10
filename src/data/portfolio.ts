export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Kartikay Srivastava',
  displayName: 'Kartikay Srivastava',
  firstName: 'KARTIKAY',
  seriesTag: 'THE ENGINEERING CUT',
  originalLabel: 'A KARTIKAY ORIGINAL',
  role: 'Software Engineer · AI & ML',
  tagline: ['Full-stack engineering', 'Backend systems', 'Applied AI'],
  intro:
    'Software engineer specializing in full-stack systems, backend architecture, and bounded applied AI. Experienced across distributed product teams and international operations, working with Python, TypeScript, React, Node.js, PostgreSQL, and verifiable LLM workflows.',
  location: 'Jaipur, India · Open to Europe & Global',
  email: 'kartikaymg57@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/kartikaysr/',
    github: 'https://github.com/KartikaySr',
    leetcode: 'https://leetcode.com/u/calipercarousel/',
    x: 'https://x.com/kartikay_sriv',
    youtube: 'https://www.youtube.com/@Kartikay-n2w',
    instagram: 'https://www.instagram.com/mindineers/',
    website: 'https://kartikaysrivastava.in/',
    credentials: 'https://drive.google.com/drive/u/0/folders/18k427YHsckEsDds7TT8ODEnrrtk_cVJX',
  },
  resumePdf: '/assets/Kartikay_Srivastava_SDE_Resume.pdf',
  resumeName: 'Kartikay_Srivastava_SDE_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Kartikay Srivastava',
  },
  interests: ['Backend engineering', 'Applied AI', 'Data systems', 'Product architecture'],
};

export const education = [
  {
    school: 'JECRC University',
    place: 'Jaipur, India',
    degree: 'B.Tech — Computer Science & Engineering (AI & ML)',
    period: '2023 – 2027',
    score: '8.72 / 10 (First Class with Distinction)',
  },
  {
    school: 'Delhi Public School',
    place: 'Jaipur, India',
    degree: 'CBSE — Classes X and XII',
    period: '2019 – 2022',
    score: 'Class XII 77.4% · Class X 89.8%',
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  place: string;
  period: string;
  points: string[];
  fieldNotes: string[];
  proofImage?: string;
  proofCaption?: string;
};

export const engineeringThesis: { num: string; question: string; answer: string }[] = [
  {
    num: '01',
    question: 'How can AI remain genuinely useful while enforcing hard data and execution boundaries?',
    answer: 'Pair probabilistic retrieval with deterministic guardrails — AST allow-listed SELECTs, read-only database roles, row/time caps, and fail-closed quotas.',
  },
  {
    num: '02',
    question: 'How can operational decisions stay traceable, evidence-backed, and human-authorized?',
    answer: 'Separate recommendation from actuation. Every decision cites versioned source evidence and requires explicit operator authorization before state transitions.',
  },
  {
    num: '03',
    question: 'How do we build data quality, explainability, and honest evaluation into the core?',
    answer: 'Measure precision/recall on real class imbalance rather than vanity accuracy, surface SHAP attributions per decision, and validate messy records upstream.',
  },
  {
    num: '04',
    question: 'How can runtimes unify developers across CLI, interfaces, plugins, and edge/cloud surfaces?',
    answer: 'Define typed extension contracts, transactional local-first outboxes (SQLite WAL), and provider-neutral orchestration across monorepo boundaries.',
  },
];

export type StoryFrame = {
  id: string;
  num: string;
  stamp: string;
  title: string;
  personOrEvent: string;
  location: string;
  year: string;
  image: string;
  context: string;
  takeaway: string;
  accent: string;
  category: 'fieldwork' | 'encounter';
};

export const storyFrames: StoryFrame[] = [
  {
    id: 'rising-rajasthan',
    num: '01',
    stamp: 'PODIUM · JAIPUR ’24',
    title: 'Rising Rajasthan Global Summit',
    personOrEvent: 'Stage Speaker · CII & RIICO Global Investment Summit',
    location: 'Jaipur, India',
    year: 'Dec 2024',
    image: '/assets/story/rising-rajasthan.webp',
    context: 'Addressed delegates on stage at the Rising Rajasthan Global Investment Summit alongside industry and policy leaders.',
    takeaway: 'Engineering impact multiplies when you can translate complex technical architecture into clear, structured decisions.',
    accent: '#71a7ff',
    category: 'fieldwork',
  },
  {
    id: 'fracht-nairobi',
    num: '02',
    stamp: 'FIELD OPS · NAIROBI ’25',
    title: 'On-Site Logistics & Data Audit',
    personOrEvent: 'Fracht Kenya Ltd · International Operations',
    location: 'Nairobi, Kenya',
    year: 'Jul–Aug 2025',
    image: '/assets/story/fracht-nairobi.webp',
    context: 'Audited physical-to-digital freight documentation and reporting workflows on-site with Fracht commercial and operations teams in Nairobi.',
    takeaway: 'Production data rarely arrives clean — reliable systems start where physical workflows meet strict schema validation.',
    accent: '#53e1d1',
    category: 'fieldwork',
  },
  {
    id: 'iit-roorkee',
    num: '03',
    stamp: 'TOP 4 · IIT ROORKEE ’25',
    title: 'BitByBit 48-Hour Hackathon',
    personOrEvent: 'Cognizance ’25 · Indian Institute of Technology Roorkee',
    location: 'IIT Roorkee',
    year: 'Mar 2025',
    image: '/assets/story/iit-roorkee.webp',
    context: 'Built and shipped a complete full-stack system over 48 hours at Cognizance ’25, placing among the Top 4 teams nationally.',
    takeaway: 'Under tight deadlines, explicit API contracts between frontend and backend outperform ad-hoc heroics every time.',
    accent: '#b9ff4a',
    category: 'fieldwork',
  },
  {
    id: 'jecrc-incubation',
    num: '04',
    stamp: 'LEADERSHIP · JIC JAIPUR',
    title: 'JECRC Incubation Centre',
    personOrEvent: 'Operations Lead · Student Entrepreneurship Ecosystem',
    location: 'Jaipur, India',
    year: '2024–2025',
    image: '/assets/story/jecrc-incubation.webp',
    context: 'Led campus incubation operations, founder mentorship sessions, and technical programming serving 1,500+ students.',
    takeaway: 'Operational clarity — clear ownership, transparent milestones, and calm coordination — scales teams far better than noise.',
    accent: '#38bdf8',
    category: 'fieldwork',
  },
  {
    id: 'tata-tribute',
    num: '05',
    stamp: 'CLEAN ENERGY EXPO · TATA POWER',
    title: 'Purpose-Driven Engineering',
    personOrEvent: 'Tata Power Pavilion · Tribute to Ratan Tata',
    location: 'Clean Energy & Mobility Expo',
    year: '2025',
    image: '/assets/story/tata-tribute.webp',
    context: 'A quiet moment at the Tata Power clean-energy pavilion honoring Ratan Tata’s legacy of ethical, long-horizon industrial stewardship.',
    takeaway: 'The highest benchmark in engineering — from energy grids to AI — is building durable institutions people can trust for decades.',
    accent: '#f5bd45',
    category: 'encounter',
  },
  {
    id: 'amit-jain',
    num: '06',
    stamp: 'ENCOUNTER · ET SUMMIT',
    title: 'With Amit Jain',
    personOrEvent: 'Co-founder & CEO, CarDekho Group',
    location: 'ET Rajasthan Business Summit',
    year: '2025',
    image: '/assets/story/amit-jain.webp',
    context: 'Met Amit Jain at The Economic Times Business Summit in Jaipur — studying how a Jaipur-rooted engineering team scaled national consumer infrastructure.',
    takeaway: 'Enduring platforms win on unit-level discipline and solving unglamorous trust bottlenecks in high-stakes transactions.',
    accent: '#ffc45d',
    category: 'encounter',
  },
  {
    id: 'shantanu-naidu',
    num: '07',
    stamp: 'ENCOUNTER · GOODFELLOWS',
    title: 'With Shantanu Naidu',
    personOrEvent: 'Founder, Goodfellows · Jaipur Bookies Meetup',
    location: 'Jaipur, India',
    year: '2025',
    image: '/assets/story/shantanu-naidu.webp',
    context: 'Connected with Shantanu Naidu at an outdoor Jaipur Bookies reading community session on human-centered institution building.',
    takeaway: 'Architecture is only half the product; genuine empathy for the end user determines whether a system earns lasting adoption.',
    accent: '#c49cff',
    category: 'encounter',
  },
  {
    id: 'sanjeev-kapoor',
    num: '08',
    stamp: 'ENCOUNTER · ET SUMMIT',
    title: 'With Sanjeev Kapoor',
    personOrEvent: 'Padma Shri Recipient & Entrepreneur',
    location: 'ET Rajasthan Business Summit',
    year: '2025',
    image: '/assets/story/sanjeev-kapoor.webp',
    context: 'Conversation at the ET Business Summit on turning personal craft into repeatable, high-standard systems over decades.',
    takeaway: 'Craft scales only when quality standards are codified into repeatable processes that hold up every single day.',
    accent: '#ff8a5c',
    category: 'encounter',
  },
];

export const experience: ExperienceItem[] = [
  {
    company: 'Grids Apps LLC',
    role: 'Software Engineer Intern',
    place: 'Remote · Palestine',
    period: 'Jul 2026 – Present',
    points: [
      'Shipped full-stack features and REST APIs using React and Node.js, collaborating with a distributed engineering team.',
      'Worked across design, implementation, testing, debugging, and deployment of web and Android applications.',
    ],
    fieldNotes: [
      'Owned end-to-end feature slices across React interfaces and Node.js REST endpoints with structured request/response validation.',
      'Collaborated asynchronously across time zones via pull-request reviews, API contract testing in Postman, and iterative bug triage across web and Android targets.',
    ],
  },
  {
    company: 'Fracht Kenya Ltd',
    role: 'Commercial Apprentice · Operations & Data',
    place: 'Nairobi, Kenya',
    period: 'Jul – Aug 2025',
    points: [
      'Reviewed logistics data-capture and reporting workflows across international operations, identifying information gaps and improvement opportunities.',
      'Worked across commercial and operations teams and communicated process observations to stakeholders.',
    ],
    fieldNotes: [
      'Traced shipment handoffs from physical desk dockets into reporting spreadsheets, pinpointing where missing timestamps and inconsistent field codes introduced downstream reconciliation delays.',
      'Presented structured workflow observations directly to Nairobi commercial and operations leads to tighten capture consistency.',
    ],
    proofImage: '/assets/story/fracht-nairobi.webp',
    proofCaption: 'On-site at Fracht Kenya operations desk · Nairobi (Summer 2025)',
  },
  {
    company: 'Samatrix Consulting Pvt. Ltd.',
    role: 'Data Analytics Intern',
    place: 'Remote · India',
    period: 'Jun – Jul 2025',
    points: [
      'Built Python and Pandas workflows to clean, transform, and validate 10,000+ operational records for downstream reporting.',
      'Investigated data inconsistencies and applied validation logic to improve dataset reliability.',
    ],
    fieldNotes: [
      'Authored repeatable Pandas normalization and schema-check scripts catching null drift, duplicate keys, and type mismatches across 10,000+ operational rows.',
      'Reduced manual spreadsheet rework by codifying deterministic pre-reporting assertions.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  status: string;
  verificationScope: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  architecture?: { label: string; detail: string }[];
  tradeoff?: string;
  failureMode?: string;
  lensTags?: ('ai' | 'backend' | 'fullstack' | 'founder')[];
  github?: string;
  liveDemo?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

const lime: Palette = { from: '#101b08', via: '#355a12', to: '#080a08', accent: '#b9ff4a' };
const teal: Palette = { from: '#061619', via: '#0b5960', to: '#070a0c', accent: '#53e1d1' };
const blue: Palette = { from: '#08122a', via: '#1e4b91', to: '#070910', accent: '#71a7ff' };
const amber: Palette = { from: '#201305', via: '#75500b', to: '#0b0907', accent: '#ffc45d' };
const violet: Palette = { from: '#160a24', via: '#543382', to: '#09070c', accent: '#c49cff' };

const projectCatalog: Project[] = [
  {
    id: 'finandrome',
    title: 'Finandrome AI',
    year: '2026',
    genre: 'LENDING OPERATIONS · EVIDENCE-BACKED AI',
    status: 'Platform foundation',
    verificationScope: 'Interactive frontend & domain foundation (synthetic browser-local workflows; Fineract & durable cloud backend scoped as integration adapters)',
    logline:
      'An integrated lending-operations and intelligence platform connecting customer intake, evidence, credit assessment, servicing visibility, reconciled analytics, and authorized AI assistance.',
    stack: ['Angular', 'Java', 'Fineract', 'AI workflows', 'Analytics', 'Document processing'],
    build: [
      'Architected a traceable lending journey from customer intake and versioned document collection through deterministic credit review, human decisioning, core-banking integration, and repayment visibility.',
      'Designed four reconciled analytics perspectives with drill-downs, scoped exports, and explicit data-freshness boundaries.',
      'Specified five evidence-backed AI workflows that anchor every model answer to authorized documents, application versions, and deterministic metric outputs.',
      'Built the interactive browser-local workflow foundation first so role boundaries and audit states are testable before wiring live Fineract persistence.',
    ],
    features: [
      'Versioned applications, submissions, resubmissions, and evidence review',
      'Role-aware customer, officer, reviewer, manager, analyst, and administrator journeys',
      'Fineract-linked loan creation, servicing visibility, reconciliation, and recovery controls',
      'Private document processing with asynchronous extraction and evidence traceability',
      'Auditable human decisions with bounded AI assistance and reproducible evaluations',
    ],
    metrics: [
      { value: '04', label: 'reconciled analytics views with freshness & source boundaries' },
      { value: '05', label: 'evidence-linked AI workflows bounded by human sign-off' },
      { value: '06', label: 'distinct operational roles with permission boundaries' },
    ],
    architecture: [
      { label: 'Intake · evidence', detail: 'Customer applications, documents, versions, and review state' },
      { label: 'Credit workflow', detail: 'Deterministic assessment, human review, approval, and audit history' },
      { label: 'Fineract adapter', detail: 'Sandbox loan lifecycle integration without replacing core accounting' },
      { label: 'Analytics layer', detail: 'Reconciled metrics, drill-downs, freshness, and scoped exports' },
      { label: 'AI assistance', detail: 'Authorized, evidence-linked answers and operational workflows' },
    ],
    tradeoff: 'Kept core loan accounting deterministic inside a Fineract adapter boundary instead of letting LLM prompts mutate credit decisions or ledger states.',
    failureMode: 'Prevents unverified AI hallucinations from affecting underwriting by requiring versioned document citations and explicit human reviewer sign-off.',
    lensTags: ['backend', 'fullstack', 'founder'],
    github: 'https://github.com/KartikaySr/Finandrome_AI',
    liveDemo: 'https://finandrome.kartikaysrivastava.in',
    palette: amber,
    motif: 'tenants',
  },
  {
    id: 'gridforge',
    title: 'GridForge-AI',
    year: '2026',
    genre: 'EDGE SYSTEMS · ENERGY · TAURI',
    status: 'Simulation prototype',
    verificationScope: 'Local edge-first simulation prototype (3,995 recorded synthetic telemetry rows & 236 passing local tests across Python, TypeScript & Rust)',
    logline:
      'An edge-first energy-intelligence simulation that makes operational recommendations traceable, bounded, human-authorized, and verifiable.',
    stack: ['React', 'TypeScript', 'Tauri', 'Rust', 'Python', 'FastAPI', 'SQLite', 'PostgreSQL'],
    build: [
      'Engineered a multi-runtime desktop prototype combining a React/Tauri operator shell, a Rust process supervisor, and a Python/FastAPI decision runtime.',
      'Designed a 14-stage decision and evidence chain from telemetry quality gates through human authorization, simulated dispatch, post-action verification, and audit.',
      'Built an offline-capable SQLite WAL transactional outbox and idempotent receiver so queued edge events reconcile cleanly after network drops.',
      'Validated the system against a 3,995-record synthetic telemetry run backed by 236 passing local tests across Python, TypeScript, and Rust.',
    ],
    features: [
      'Telemetry quality gates and explicit unknown/degraded states',
      'Human authorization separated from system recommendations',
      'SQLite WAL storage and transactional event outbox',
      'Offline sync with idempotent event reconciliation',
      'Simulation-only factory inputs and responses',
    ],
    metrics: [
      { value: '3,995', label: 'synthetic telemetry records processed in recorded simulation' },
      { value: '236', label: 'passing local tests across Python, TypeScript & Rust' },
      { value: '14', label: 'traceable stages in the operational evidence chain' },
    ],
    architecture: [
      { label: 'Telemetry', detail: 'Synthetic inputs with quality checks' },
      { label: 'React · Tauri', detail: 'Operator interface and desktop shell' },
      { label: 'Rust supervisor', detail: 'Lifecycle and bounded IPC' },
      { label: 'FastAPI runtime', detail: 'Recommendation and evidence flow' },
      { label: 'SQLite · PostgreSQL', detail: 'Outbox, sync, and audit records' },
    ],
    tradeoff: 'Chose local SQLite WAL + transactional outbox over direct cloud writes so edge operators never lose audit state when substation connectivity drops.',
    failureMode: 'Degrades explicitly to UNKNOWN / HOLD states on corrupt telemetry or missing operator sign-off, and deduplicates retried outbox batches via idempotency keys.',
    lensTags: ['backend', 'fullstack', 'ai'],
    github: 'https://github.com/KartikaySr/GridForge-AI',
    liveDemo: 'https://gridforgeai.kartikaysrivastava.in',
    palette: lime,
    motif: 'flow',
  },
  {
    id: 'aetherq',
    title: 'AetherQ',
    year: '2026',
    genre: 'RAG · DATA GOVERNANCE · FULL STACK',
    status: 'Live prototype',
    verificationScope: 'Deployed full-stack Next.js + Supabase pgvector prototype with AST-validated read-only SQL execution boundary',
    logline:
      'A document and analytics workspace combining retrieval-augmented generation, governed natural-language SQL, and conversational AI.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'pgvector', 'LLMs'],
    build: [
      'Built a full-stack document-intelligence workspace pairing pgvector semantic retrieval with source-linked citations.',
      'Implemented an intent router that dispatches unstructured questions to RAG, structured metric questions to governed SQL, or hybrid prompts to a fused path.',
      'Enforced a defense-in-depth SQL execution boundary: parsed allow-listed SELECT statements, a read-only Postgres role, row and statement-timeout caps, private storage, and fail-closed quotas.',
    ],
    features: [
      'Document retrieval with pgvector-backed semantic search',
      'Source-linked LLM responses',
      'Analytics questions routed to a governed SQL path',
      'Read-only SQL policy and bounded query execution',
      'Supabase Auth, row-level security, and private document storage',
    ],
    metrics: [
      { value: '03', label: 'routed query paths (pgvector RAG · Governed SQL · Fused)' },
      { value: 'SELECT', label: 'strict AST allow-list + read-only warehouse role' },
      { value: 'RLS', label: 'tenant-isolated Supabase Postgres & fail-closed quotas' },
    ],
    architecture: [
      { label: 'Next.js workspace', detail: 'Documents, chat, and analytics UI' },
      { label: 'Intent routing', detail: 'Select retrieval, analytics, or fused path' },
      { label: 'RAG · pgvector', detail: 'Retrieve source-linked document context' },
      { label: 'SQL policy', detail: 'Validate read-only bounded analytics queries' },
      { label: 'Supabase', detail: 'Auth, private storage, and Postgres data' },
    ],
    tradeoff: 'Validated generated SQL at the AST + database-role layer rather than relying on prompt instructions, trading unrestricted SQL flexibility for hard tenant safety.',
    failureMode: 'Fails closed before execution on DDL/DML verbs, disallowed tables, missing tenant scopes, statement timeouts, or exhausted rate quotas.',
    lensTags: ['ai', 'backend', 'fullstack'],
    github: 'https://github.com/KartikaySr/AetherQ--RAG-based-Document-Text---to---SQL-analyzer',
    liveDemo: 'https://aetherq.kartikaysrivastava.in',
    palette: teal,
    motif: 'shield',
  },
  {
    id: 'nexus',
    title: 'Nexus Fraud Intelligence',
    year: '2025–2026',
    genre: 'MACHINE LEARNING · EXPLAINABLE AI',
    status: 'Research prototype',
    verificationScope: 'Held-out evaluation on 85,443 test transactions (148 fraud cases · 0.173% base rate); quantum/federated modules isolated as exploratory tracks',
    logline:
      'A transaction-risk prototype exploring fraud scoring, model comparison, explanations, and analyst-facing streaming surfaces.',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'FastAPI', 'SHAP'],
    build: [
      'Built an end-to-end Python fraud-evaluation pipeline comparing Random Forest, XGBoost, LightGBM, and CatBoost on severely imbalanced transaction data.',
      'Achieved 0.88 F1, 90% precision, and 86% recall with Random Forest across 85,443 held-out test transactions containing 148 true fraud cases.',
      'Integrated per-transaction SHAP feature attributions alongside a FastAPI scoring service and analyst-facing Streamlit inspection surface, keeping experimental quantum/federated modules strictly isolated from the classical benchmark.',
    ],
    features: [
      'Model comparison for imbalanced transaction data',
      'Per-transaction explanation work documented with SHAP',
      'FastAPI backend and analyst-facing Streamlit demo',
      'WebSocket and SSE interaction surfaces in the architecture',
      'Quantum and federated-learning modules treated as research tracks',
    ],
    metrics: [
      { value: '0.88', label: 'Random Forest F1 score on held-out imbalanced test set' },
      { value: '90%', label: 'precision (minimizing false-positive card blocks)' },
      { value: '86%', label: 'recall across 148 fraud cases in 85,443 test txns' },
      { value: '0.17%', label: 'extreme fraud base rate evaluated with SHAP attributions' },
    ],
    architecture: [
      { label: 'Transactions', detail: 'Prepare and engineer evaluation features' },
      { label: 'Model evaluation', detail: 'Compare classical classifiers' },
      { label: 'Fraud scoring', detail: 'Random Forest reported evaluation' },
      { label: 'SHAP explanations', detail: 'Explore per-transaction factors' },
      { label: 'FastAPI · Streamlit', detail: 'Prototype API and analyst demo' },
    ],
    tradeoff: 'Optimized precision-recall balance (0.88 F1) + per-transaction SHAP explainability instead of chasing raw accuracy (where predicting zero fraud scores 99.83% but catches nothing).',
    failureMode: 'Exposes per-feature SHAP drivers to human analysts so borderline anomalies can be audited rather than opaque black-box auto-declines.',
    lensTags: ['ai', 'backend'],
    github: 'https://github.com/KartikaySr/Credit-Card-Fraud-Detection-System',
    liveDemo: 'https://credit.kartikaysrivastava.in',
    palette: blue,
    motif: 'shield',
  },
  {
    id: 'mindineers',
    title: 'MindineersOS',
    year: '2026',
    genre: 'AGENT PLATFORMS · PLUGINS · MONOREPO',
    status: 'Open-source platform',
    verificationScope: 'Open-source TypeScript/Bun monorepo architecture spanning 150+ plugin & provider packages with scenario benchmarking',
    logline:
      'A plugin-oriented agent operating system exploring a shared runtime across local tools, dashboards, model providers, and cloud surfaces.',
    stack: ['TypeScript', 'Bun', 'Turbo', 'React', 'Hono', 'Drizzle', 'PostgreSQL'],
    build: [
      'Structured a modular TypeScript, Bun, and Turborepo platform around a shared framework core, agent runtime, plugin loader, CLI, operator dashboards, Hono cloud API, and native bridges.',
      'Unified 150+ plugin and provider integrations behind typed extension contracts for actions, providers, services, routes, and events.',
      'Paired model-provider-neutral orchestration with governance policies, scenario-runner harnesses, and benchmark suites to keep a wide plugin surface testable.',
    ],
    features: [
      'Plugin registrations for actions, providers, services, routes, and events',
      'Model-provider-neutral architecture',
      'Local and cloud execution surfaces',
      'PostgreSQL and pgvector persistence options',
      'Scenario-runner and benchmark-oriented evaluation',
    ],
    metrics: [
      { value: '150+', label: 'plugin & provider integrations under shared contracts' },
      { value: '05', label: 'extension primitives (actions, providers, services, routes, events)' },
      { value: 'CLI+API', label: 'unified runtime across local CLI, React UI & Hono cloud' },
    ],
    architecture: [
      { label: 'CLI · dashboards', detail: 'Developer and operator surfaces' },
      { label: 'Framework core', detail: 'Shared extension contracts' },
      { label: 'Plugin loader', detail: 'Actions, providers, routes, and events' },
      { label: 'Agent runtime', detail: 'Coordinate tools and model providers' },
      { label: 'Local · cloud bridges', detail: 'Execution and persistence options' },
    ],
    tradeoff: 'Enforced strict typed registration contracts (actions/providers/routes/events) at the plugin boundary so adding integrations never couples core runtime state to a single LLM vendor.',
    failureMode: 'Isolates misbehaving plugins via explicit lifecycle hooks and scenario-runner regression checks before deployment across CLI or cloud bridges.',
    lensTags: ['ai', 'fullstack', 'founder', 'backend'],
    github: 'https://github.com/KartikaySr/MindineersOS',
    liveDemo: 'https://mindineers.com',
    palette: violet,
    motif: 'tenants',
  },
  {
    id: 'codeambers',
    title: 'CodeAmbers',
    year: '2026',
    genre: 'DEVELOPER TOOLS · COLLABORATIVE AI',
    status: 'Product prototype',
    verificationScope: 'Deployed Next.js + Express + WebSockets monorepo prototype with server-authoritative Supabase RLS persistence',
    logline:
      'A browser-based development workspace bringing a developer and AI-assisted coding tools together across chat, editor, terminal, and preview.',
    stack: ['Next.js', 'TypeScript', 'React', 'Express', 'Supabase', 'WebSockets'],
    build: [
      'Architected a workspace-based TypeScript monorepo separating the Next.js browser IDE from a dedicated Express + WebSocket execution service.',
      'Made workspace and file mutations server-authoritative on Supabase Postgres with Row-Level Security so client tabs cannot spoof cross-workspace writes.',
      'Streamed live agent edits and execution output over WebSockets into a four-pane IDE layout (chat, code editor, terminal, and live preview).',
    ],
    features: [
      'Browser workspace with chat, code editor, terminal, and preview',
      'REST routes for workspaces and files',
      'WebSocket-based streaming interaction',
      'Supabase persistence and row-level security',
      'Deployment split documented for frontend and backend services',
    ],
    metrics: [
      { value: '04', label: 'synchronized IDE panes (Chat · Editor · Terminal · Preview)' },
      { value: 'WS+REST', label: 'dual transport for low-latency streams & atomic mutations' },
      { value: 'RLS', label: 'server-authoritative Supabase Postgres workspace isolation' },
    ],
    architecture: [
      { label: 'Next.js IDE', detail: 'Editor, chat, terminal, and preview' },
      { label: 'Express API', detail: 'Workspace, file, and execution routes' },
      { label: 'WebSockets', detail: 'Stream agent output to the browser' },
      { label: 'Supabase Postgres', detail: 'Workspace persistence with RLS' },
    ],
    tradeoff: 'Split long-lived WebSocket execution streams onto an Express service rather than serverless functions to avoid cold-start timeouts during active coding sessions.',
    failureMode: 'Protects file integrity via server-authoritative REST writes + Supabase RLS so dropped WebSocket frames never corrupt persisted workspace state.',
    lensTags: ['fullstack', 'backend', 'ai'],
    github: 'https://github.com/KartikaySr/CodeAmbers',
    liveDemo: 'https://codeambers.kartikaysrivastava.in',
    palette: amber,
    motif: 'flow',
  },
];

export const projects: Project[] = ['mindineers', 'finandrome', 'aetherq', 'nexus', 'codeambers', 'gridforge']
  .map((id) => projectCatalog.find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project));

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'nec',
    title: 'National Winner',
    org: 'National Entrepreneurship Challenge · IIT Bombay',
    detail: 'Contingent member of the National Entrepreneurship Challenge 2024 winning team.',
    laurel: 'National Recognition',
  },
  {
    id: 'bit-by-bit',
    title: 'Top 4 Team',
    org: 'BitByBit · Cognizance · IIT Roorkee',
    detail: 'Placed among the top four teams in the 48-hour hackathon at Cognizance 2025.',
    laurel: '48-Hour Hackathon',
  },
  {
    id: 'incubation-centre',
    title: 'Operations Lead',
    org: 'JECRC Incubation Centre',
    detail: 'Coordinated entrepreneurship programming and operations engaging 1,500+ students.',
    laurel: 'Leadership',
  },
  {
    id: 'ecell',
    title: 'Campus Executive',
    org: 'E-Cell · IIT Bombay',
    detail: 'Represented JECRC University and supported campus outreach and partnerships.',
    laurel: 'Campus Leadership',
  },
];

export type Certification = { issuer: string; name: string; link?: string; image?: string; date?: string };

export const certifications: Certification[] = [
  {
    issuer: 'Google Cloud',
    name: 'Google Cloud Computing Foundations',
    link: 'https://www.credly.com/badges/206b9d37-2efa-4140-8012-cd9d5553f2ab/linked_in_profile',
  },
  {
    issuer: 'Google',
    name: 'Data Structures in Python',
    link: 'https://www.coursera.org/account/accomplishments/verify/INYN8QKVMN7U',
  },
  {
    issuer: 'DeepLearning.AI',
    name: 'AI-Powered Software and System Design',
    link: 'https://www.coursera.org/account/accomplishments/verify/BYOTILBGK66J',
  },
  {
    issuer: 'Amazon',
    name: 'Full Stack Web Development',
    link: profile.links.credentials,
  },
  {
    issuer: 'NPTEL · IIT Roorkee',
    name: 'Leadership and Team Effectiveness',
    image: '/assets/credentials/leadership-team-effectiveness.webp',
    date: 'Jan–Apr 2026 · 78%',
  },
  {
    issuer: 'NPTEL · IIT Roorkee',
    name: 'Soft Skills',
    image: '/assets/credentials/soft-skills.webp',
    date: 'Jul–Oct 2025 · 87% · Top 2%',
  },
  {
    issuer: 'E-Cell · IIT Bombay',
    name: 'Campus Ambassador · CA 2024',
    image: '/assets/credentials/ecell-campus-ambassador-2024.webp',
    date: 'Campus Ambassador Internship Program 2024',
  },
  {
    issuer: 'Cognizance · IIT Roorkee',
    name: 'BitByBit 48-hour Hackathon',
    image: '/assets/credentials/bitbybit-hackathon.webp',
  },
  {
    issuer: 'Udemy',
    name: 'Natural Language Preprocessing using spaCy',
    link: 'https://www.udemy.com/certificate/UC-cde8b85b-0289-44f4-8a14-c74b90829fa8/',
  },
  {
    issuer: 'Udemy',
    name: 'Generative AI Governance',
    link: 'https://www.udemy.com/certificate/UC-2513247b-982c-4e01-aef0-17163fc722d7/',
  },
  {
    issuer: 'Samatrix Consulting',
    name: 'Deep Learning Practical with Python',
    link: 'https://verify.netcredential.com/roy8augy5D',
  },
  {
    issuer: 'Samatrix Consulting',
    name: 'Neural Networks & Deep Learning',
    link: 'https://verify.netcredential.com/roy8B3pzRI',
  },
  {
    issuer: 'Samatrix Consulting',
    name: 'Data Analysis Using Python',
    link: 'https://verify.netcredential.com/roy81ZS9as',
  },
  {
    issuer: 'Samatrix Consulting',
    name: 'Probabilistic Modelling Using Python',
    link: 'https://verify.netcredential.com/roy8EVB0a4',
  },
  {
    issuer: 'Samatrix Consulting',
    name: 'Certificate in Fundamentals of Artificial Intelligence and Data Analytics',
    link: 'https://verify.netcredential.com/roy8T5TMsc',
  },
  {
    issuer: 'Apna College · Alpha',
    name: 'DSA with Java',
    image: '/assets/credentials/dsa-with-java.pdf',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Application and data work',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Java', mono: 'Jv' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'C++', mono: 'C+' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Product interfaces',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'HTML5', mono: 'Ht' },
      { name: 'CSS3', mono: 'Cs' },
      { name: 'Tailwind CSS', mono: 'Tw' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Services and integration',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'WebSockets', mono: 'Ws' },
    ],
  },
  {
    id: 'data',
    title: 'Data & AI',
    subtitle: 'Retrieval, analytics, and machine learning',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'Supabase', mono: 'Sb' },
      { name: 'pgvector', mono: 'Pv' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'Machine Learning', mono: 'ML' },
      { name: 'RAG & LLMs', mono: 'AI' },
    ],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    subtitle: 'Build, test, and ship',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Tauri', mono: 'Ta' },
      { name: 'Rust', mono: 'Rs' },
      { name: 'Debugging', mono: 'Db' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'Computer Science',
    subtitle: 'Engineering foundations',
    skills: [
      { name: 'Data Structures & Algorithms', mono: 'DS' },
      { name: 'Object-Oriented Programming', mono: 'OO' },
      { name: 'DBMS', mono: 'DB' },
      { name: 'Operating Systems', mono: 'OS' },
      { name: 'Computer Networks', mono: 'CN' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['GridForge-AI', 'Nexus Fraud Intelligence', 'Samatrix analytics workflows'],
  TypeScript: ['CodeAmbers', 'MindineersOS', 'GridForge-AI'],
  JavaScript: ['React and Node.js project work'],
  Java: ['B.Tech CSE coursework'],
  SQL: ['AetherQ governed analytics', 'PostgreSQL'],
  'C++': ['B.Tech CSE coursework'],
  React: ['GridForge-AI', 'CodeAmbers', 'MindineersOS'],
  'Next.js': ['AetherQ', 'CodeAmbers'],
  HTML5: ['Web application development'],
  CSS3: ['Web application development'],
  'Tailwind CSS': ['AetherQ', 'MindineersOS'],
  'Node.js': ['Grids Apps internship', 'CodeAmbers'],
  'Express.js': ['CodeAmbers'],
  FastAPI: ['GridForge-AI', 'Nexus Fraud Intelligence'],
  'REST APIs': ['Grids Apps internship', 'AetherQ', 'CodeAmbers'],
  WebSockets: ['CodeAmbers', 'MindineersOS architecture'],
  PostgreSQL: ['AetherQ', 'GridForge-AI', 'CodeAmbers'],
  Supabase: ['AetherQ', 'CodeAmbers'],
  pgvector: ['AetherQ semantic retrieval'],
  Pandas: ['Samatrix Consulting internship'],
  'Machine Learning': ['Nexus Fraud Intelligence', 'B.Tech AI & ML'],
  'RAG & LLMs': ['AetherQ'],
  Docker: ['Software development and project environments'],
  'Git / GitHub': ['Distributed engineering workflows', 'Public project repositories'],
  Tauri: ['GridForge-AI'],
  Rust: ['GridForge-AI'],
  Debugging: ['Grids Apps internship', 'GridForge-AI'],
  Postman: ['API development and testing'],
  'Data Structures & Algorithms': ['B.Tech CSE'],
  'Object-Oriented Programming': ['B.Tech CSE'],
  DBMS: ['B.Tech CSE', 'AetherQ'],
  'Operating Systems': ['B.Tech CSE'],
  'Computer Networks': ['B.Tech CSE'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Foundations',
    period: '2023 – 2027',
    synopsis: 'Computer Science and AI & ML at JECRC University, alongside hands-on engineering and data work.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Computer Science',
        description: 'B.Tech in Computer Science & Engineering (AI & ML) — grounding systems design in algorithms, databases, and applied machine learning.',
        tags: ['JECRC University', 'AI & ML', '2023–2027'],
        runtime: 'Jaipur, India',
        palette: blue,
      },
      {
        code: 'S01 E02',
        title: 'Engineering Core',
        description: 'Building a foundation in data structures, object-oriented programming, databases, operating systems, and networks.',
        tags: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
        runtime: 'Computer Science',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Data in Practice',
    period: '2025',
    synopsis: 'Data analytics and operational workflow experience across remote and international teams.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Operational Data',
        description: 'Used Python and Pandas to clean, transform, and validate 10,000+ operational records for analytics workflows.',
        tags: ['Python', 'Pandas', 'Data Quality'],
        runtime: 'Samatrix Consulting · Jun–Jul 2025',
        palette: teal,
      },
      {
        code: 'S02 E02',
        title: 'Across Operations',
        description: 'Reviewed logistics data-capture and reporting workflows and shared process observations with cross-functional teams.',
        tags: ['Logistics', 'Workflow Analysis', 'Kenya'],
        runtime: 'Fracht Kenya · Jul–Aug 2025',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'Shipping Software',
    period: '2026 – Present',
    synopsis: 'Full-stack internship work and a growing set of systems spanning web products, applied AI, and edge software.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Distributed Engineering',
        description: 'Contributing full-stack features and REST APIs with React and Node.js across a distributed engineering team.',
        tags: ['React', 'Node.js', 'REST APIs'],
        runtime: 'Grids Apps LLC · Jul 2026–Present',
        palette: lime,
      },
      {
        code: 'S03 E02',
        title: 'Applied AI Products',
        description: 'Building document retrieval and governed analytics in AetherQ, alongside explainable fraud-model experiments in Nexus.',
        tags: ['RAG', 'LLMs', 'Machine Learning'],
        runtime: 'AetherQ · Nexus',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'Systems & Platforms',
        description: 'Exploring offline-capable energy simulations, collaborative developer tools, and plugin-oriented agent systems.',
        tags: ['Edge Systems', 'Developer Tools', 'Agent Platforms'],
        runtime: 'GridForge · CodeAmbers · MindineersOS',
        palette: blue,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Edge systems', title: 'GridForge-AI', detail: '14-stage simulation evidence chain', palette: lime },
  { label: 'Applied AI', title: 'AetherQ', detail: 'Document retrieval + governed analytics', palette: teal },
  { label: 'ML evaluation', title: 'Nexus', detail: 'Fraud scoring with reported test metrics', palette: blue },
  { label: 'Distributed systems', title: 'MindineersOS', detail: 'Plugin-oriented agent platform', palette: violet },
  { label: 'Developer tools', title: 'CodeAmbers', detail: 'Collaborative AI development workspace', palette: amber },
  { label: 'Production work', title: 'Software Engineer Intern', detail: 'Grids Apps LLC', palette: teal },
  { label: 'Data engineering', title: '10,000+ records', detail: 'Python / Pandas validation workflows', palette: blue },
  { label: 'Academic focus', title: 'B.Tech · AI & ML', detail: 'JECRC University · Systems & Machine Learning', palette: violet },
  { label: 'Team recognition', title: 'National Winner', detail: 'National Entrepreneurship Challenge 2024', palette: amber },
  { label: 'Hackathon', title: 'Top 4 Team', detail: 'BitByBit · Cognizance 2025', palette: lime },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Engineering focus',
    title: 'Full-stack systems',
    lines: ['React, Next.js, Node.js, FastAPI', 'APIs, data stores, and shipping workflows'],
    chips: ['TypeScript', 'Python', 'PostgreSQL'],
  },
  {
    kicker: 'Applied AI',
    title: 'Useful, bounded AI',
    lines: ['AetherQ combines document retrieval and governed analytics', 'Nexus explores explainable fraud scoring'],
    chips: ['RAG', 'pgvector', 'Machine Learning'],
  },
  {
    kicker: 'Edge & resilience',
    title: 'Built for evidence',
    lines: ['GridForge-AI models an offline-capable energy workflow', 'Its factory data and responses are synthetic simulations'],
    chips: ['Tauri', 'Rust', 'FastAPI'],
  },
  {
    kicker: 'Experience',
    title: 'From data to products',
    lines: ['Software engineering at Grids Apps LLC', 'Python analytics at Samatrix Consulting', 'International operations exposure in Kenya'],
  },
  {
    kicker: 'Teamwork',
    title: 'Build with people',
    lines: ['National Entrepreneurship Challenge 2024 winning team', 'Top 4 at the BitByBit 48-hour hackathon'],
  },
];

export type ProfileId = 'portfolio' | 'recruiter' | 'engineer' | 'projects';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'portfolio',
    name: 'Full Portfolio',
    blurb: 'The complete story, in order',
    color: '#b9ff4a',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Hiring Team',
    blurb: 'Experience, projects, and résumé first',
    color: '#71a7ff',
    order: ['story', 'originals', 'moments', 'skills', 'about', 'journey', 'picks'],
  },
  {
    id: 'engineer',
    name: 'Engineering',
    blurb: 'Systems, architecture, and implementation',
    color: '#53e1d1',
    order: ['originals', 'skills', 'journey', 'about', 'moments', 'story', 'picks'],
  },
  {
    id: 'projects',
    name: 'Project Tour',
    blurb: 'Go straight to the case studies',
    color: '#ffc45d',
    order: ['originals', 'picks', 'about', 'journey', 'skills', 'moments', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'Profile', card: 'About Kartikay', meta: 'Focus • Education • Background', palette: violet },
  journey: { nav: 'Experience', card: 'Experience', meta: 'Internships • Engineering journey', palette: amber },
  originals: { nav: 'Projects', card: 'Case Studies', meta: `${projects.length} systems • Selected work`, palette: lime },
  picks: { nav: 'Highlights', card: 'Engineering Highlights', meta: 'Selected work • Recognition', palette: teal },
  skills: { nav: 'Skills', card: 'Technical Skills', meta: `${skillCategories.length} skill groups`, palette: blue },
  moments: { nav: 'Recognition', card: 'Recognition', meta: `${achievements.length} highlights • ${certifications.length} credentials`, palette: amber },
  story: { nav: 'Resume', card: 'Résumé', meta: 'View and download the current résumé', palette: violet },
};
