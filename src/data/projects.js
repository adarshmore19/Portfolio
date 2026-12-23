import careosDashboardImg from '../assets/project-images/careos-saathi/dashboard-family.png';
import careosSchemesImg from '../assets/project-images/careos-saathi/schemes.png';
import careosVoiceImg from '../assets/project-images/careos-saathi/voice.png';
import minilangTurtleImg from '../assets/project-images/minilang/turtle_art.png';
import minilangGrowthImg from '../assets/project-images/minilang/quarterly_growth.png';
import minilangRatingsImg from '../assets/project-images/minilang/department_ratings.png';
import kernelLabSvg from '../assets/project-images/kernel-lab.svg';
import minilangSvg from '../assets/project-images/minilang.svg';

export const personalInfo = {
  name: 'Adarsh More',
  role: 'Software Engineer & Systems Builder',
  tagline: 'Building full-stack platforms, deterministic verification engines, compilers, and interactive systems tooling.',
  location: 'Pune, India',
  availability: 'Available for internships, full-time roles & systems builds',
  email: 'adarshmore20@gmail.com',
  github: 'https://github.com/adarshmore19',
  linkedin: 'https://www.linkedin.com/in/adarsh-more-b62361329',
};

export const projects = [
  {
    id: 'careos-saathi',
    title: 'CareOS Saathi',
    tagline: 'Voice-First Elderly Care & Explainable Gov-Scheme Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack / GovTech AI',
    description:
      'A multilingual (English, Hindi, Marathi) elderly care and government benefits platform built as a Next.js 15 + FastAPI monorepo with 25-table Supabase FORCE Row-Level Security, OCR document vault, and an explainable deterministic eligibility engine.',
    longDescription:
      'CareOS Saathi separates registered user accounts from elder care profiles so elders can manage care independently or collaborate with authorized family members and caretakers. Built with Next.js 15, React 19, TypeScript, Python 3.12 FastAPI, SQLAlchemy 2 async + asyncpg, Alembic migrations, Supabase Auth/Storage/RLS, and 3 GitHub Actions CI pipelines.',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase RLS', 'Docker', 'GitHub Actions'],
    image: careosDashboardImg,
    gallery: [
      { label: 'Family Care Dashboard', src: careosDashboardImg },
      { label: 'Explainable Scheme Eligibility', src: careosSchemesImg },
      { label: 'Multilingual Voice Assistant', src: careosVoiceImg },
    ],
    status: 'Active',
    metrics: '25 RLS tables · 3 CI workflows · 3 languages',
    highlights: [
      'Layered FastAPI backend (endpoints → services → repositories → asyncpg models) with 3 Alembic migrations and JWKS/HS256 JWT validation',
      '25-table PostgreSQL schema protected by FORCE ROW LEVEL SECURITY, relationship permission scoping, and single-use hashed invitations',
      'Deterministic rule-based scheme eligibility engine outputting matched rules, unmet rules, missing inputs, and missing documents',
      'Verified by Pytest (incl. test_rls.py & test_jwt.py), Vitest, Playwright, Ruff, ESLint, and 3 GitHub Actions CI workflows',
    ],
    links: {
      github: 'https://github.com/adarshmore19/CareOS-Saathi',
      demo: 'https://care-os-saathi.vercel.app',
    },
  },
  {
    id: 'spastata',
    title: 'Spastata',
    tagline: 'Trust-First Client Brief Analyzer & Quote-Offset Verifier',
    category: 'ai',
    categoryLabel: 'Deterministic NLP / Full-Stack',
    description:
      'Turns vague client project requests into clear, editable briefs without inventing details. Every extracted requirement is classified as Confirmed (verified word-for-word character span), Unclear (ambiguous term + reason), or Missing (clarification question).',
    longDescription:
      'Spastata treats scope ambiguity as a trust problem rather than a generic text-generation task. A 29-file deterministic TypeScript rules engine performs quote-offset verification, vague-term detection, intra-request contradiction analysis, dependency graphing, and scope-drift impact tracking across 22 Vercel serverless endpoints and Supabase schemas.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel Serverless', 'Supabase', 'Zod', 'Vitest'],
    image: null,
    status: 'Active',
    metrics: '29 rule modules · 30+ Vitest suites · 0 invented facts',
    highlights: [
      'quoteVerifier.ts normalizes whitespace/punctuation while preserving exact character start/end index maps to original client text',
      'Detects intra-request contradictions, missing decision owners (pages, content, deadline, DoD), and multi-version scope drift',
      'Backed by 22 Vercel serverless API handlers, rate limiting, OCR fallback, and an automated evaluation runner with trust reports',
    ],
    links: {
      github: 'https://github.com/adarshmore19/Spastata',
      demo: 'https://spastata.vercel.app',
    },
  },
  {
    id: 'minilang',
    title: 'MiniLang',
    tagline: 'Programming Language, Two-Pass Compiler & Stack VM in Java 21',
    category: 'systems',
    categoryLabel: 'Compilers / Language Runtime',
    description:
      'A complete programming language workbench built from scratch in Java 21+ with zero external runtime dependencies—spanning Lexer, recursive-descent AST Parser, two-pass Bytecode Compiler, Stack VM, PNG plotter, turtle graphics, and embedded Web Studio.',
    longDescription:
      'MiniLang pairs approachable scripting syntax with an authentic compiler and runtime architecture: 36 bytecode opcodes, constant folding, jump backpatching, call-frame stack unwinding with MAX_CALL_STACK_DEPTH=1000 recursion protection, OOP classes/methods, try/catch exception handlers, and an embedded HTTP Web Studio featuring AST and bytecode disassembly tabs.',
    tech: ['Java 21', 'Maven', 'JUnit 5', 'Compilers', 'AST Parsers', 'Bytecode VM', 'Embedded HTTP'],
    image: minilangSvg,
    gallery: [
      { label: 'Turtle Vector Render (turtle_demo.ml)', src: minilangTurtleImg },
      { label: 'Quarterly Growth Chart (PlotEngine)', src: minilangGrowthImg },
      { label: 'Department Ratings Chart (PlotEngine)', src: minilangRatingsImg },
    ],
    status: 'Completed',
    metrics: '36 opcodes · 8 JUnit 5 suites · 0 runtime deps',
    highlights: [
      'Full compiler pipeline: Lexer → Recursive-Descent Parser → Two-Pass Compiler (constant folding + jump backpatching) → Stack VM',
      'Supports closures/functions, OOP class dispatch, arrays/maps, try/catch exception unwinding, and recursion depth guards',
      'Ships with built-in PNG Chart Plotter, Turtle Graphics engine, 18 .ml example programs, and an interactive Java WebServer IDE',
    ],
    links: {
      github: 'https://github.com/adarshmore19/Minilang',
      demo: '',
    },
  },
  {
    id: 'kernel-lab',
    title: 'KernelLab',
    tagline: 'Interactive OS CPU Scheduling & VirtualFS Linux Workbench',
    category: 'systems',
    categoryLabel: 'Systems / Operating Systems',
    description:
      'A zero-backend operating systems laboratory implementing 6 CPU scheduling algorithms (FCFS, SJF, SRTF, Round Robin, Preemptive & Non-Preemptive Priority), an in-browser Fish-style Linux shell over a virtual filesystem, and memory page-replacement labs.',
    longDescription:
      'KernelLab runs deterministic operating systems simulations directly in the browser. Its scheduling engine produces cycle-by-cycle ready/terminated queues, Gantt timeline blocks, and waiting/turnaround metrics, while VirtualFS.ts models POSIX directory trees, inode metadata, and octal permissions for interactive shell pipelines.',
    tech: ['TypeScript', 'React 19', 'Vite', 'Tailwind CSS', 'Recharts', 'Vitest', 'Operating Systems'],
    image: kernelLabSvg,
    status: 'Active',
    metrics: '6 CPU schedulers · VirtualFS · 9 Vitest suites',
    highlights: [
      '6 deterministic CPU schedulers (FCFS, SJF, SRTF, Round Robin, Priority Preemptive/Non-Preemptive) with timeline slicing',
      'Sandboxed POSIX-style VirtualFS (VirtualFS.ts) supporting chmod octals, pipelines, redirects, and shell command parsing',
      'Interactive OS Concept Labs for Process Control Blocks (PCB) and FIFO / LRU / OPT Virtual Memory page replacement',
    ],
    links: {
      github: 'https://github.com/adarshmore19/Kernel-Lab',
      demo: 'https://kernellab.vercel.app',
    },
  },
  {
    id: 'prism',
    title: 'PRISM (Proof-of-Action)',
    tagline: 'Evidence Integrity & Multi-Signal Verification Platform',
    category: 'fullstack',
    categoryLabel: 'Civic Tech / Verification Pipeline',
    description:
      'Collaborative civic-tech verification platform (forked from AnujRAuti/PRISM with full-stack backend and deployment additions) for auditing public infrastructure field evidence via cryptographic hashing, EXIF/GIS/vision signal fusion, and human review workflows.',
    longDescription:
      'Extending the upstream AnujRAuti/PRISM repository (which holds docs, frontend, and OpenAPI specs), my fork contributions integrate the FastAPI backend (engines, background workers, security, observability), 16 Alembic schema migrations, multi-Indian language React PWA support, GIS mapping, and Vercel/Render/Supabase/Upstash deployment configuration.',
    tech: ['FastAPI', 'Python', 'Alembic', 'PostgreSQL', 'React 19', 'PostGIS', 'Docker', 'Pytest'],
    image: null,
    status: 'Active',
    metrics: '16 Alembic migrations · Multi-signal fusion · Team fork',
    highlights: [
      'Added FastAPI backend architecture (api, engines, services, workers, repositories, security) and 16 Alembic database migrations',
      'Separates cryptographic hash integrity, duplicate/perceptual fingerprints, temporal bounds, and geospatial checks from human review verdicts',
      'Configured production deployment pipelines across Vercel (React PWA), Render (FastAPI), Supabase (PostgreSQL), and Upstash (Redis)',
    ],
    links: {
      github: 'https://github.com/adarshmore19/PRISM',
      demo: 'https://prism-tempest-co.vercel.app',
    },
  },
];

export const heroArchitectures = {
  careos: {
    id: 'careos',
    tabLabel: 'CareOS Saathi',
    title: 'CareOS Saathi — Elder Care & Scheme Engine',
    badge: 'Next.js 15 · FastAPI · Supabase RLS',
    status: '25 Tables · FORCE RLS',
    repoUrl: 'https://github.com/adarshmore19/CareOS-Saathi',
    demoUrl: 'https://care-os-saathi.vercel.app',
    pipeline: [
      {
        step: '01. SSR Auth & Edge',
        detail: 'Next.js 15 + @supabase/ssr cookie session',
        contract: 'ES256 JWKS / HS256 JWT',
        file: 'apps/web/src/middleware.ts',
      },
      {
        step: '02. Async API & Authz',
        detail: 'FastAPI dependency & relationship permission guard',
        contract: 'ElderProfile + CareCircle role',
        file: 'services/api/app/services/authorization_service.py',
      },
      {
        step: '03. Rule Eligibility',
        detail: 'Deterministic scheme rule & document evaluation',
        contract: 'matched / unmet / missing_inputs',
        file: 'services/api/app/services/eligibility_service.py',
      },
      {
        step: '04. RLS Persistence',
        detail: 'asyncpg + PostgreSQL FORCE ROW LEVEL SECURITY',
        contract: '25 tables · private OCR vault',
        file: 'services/api/alembic/versions/',
      },
    ],
    metrics: [
      { label: 'Schema & Auth', value: '25 Tables + RLS' },
      { label: 'CI Pipelines', value: '3 GH Workflows' },
      { label: 'Languages', value: 'EN · HI · MR' },
    ],
  },
  spastata: {
    id: 'spastata',
    tabLabel: 'Spastata',
    title: 'Spastata — Deterministic Brief & Quote Verifier',
    badge: 'TypeScript Rules Engine · Vercel API',
    status: 'Zero Hallucination',
    repoUrl: 'https://github.com/adarshmore19/Spastata',
    demoUrl: 'https://spastata.vercel.app',
    pipeline: [
      {
        step: '01. Signal Extraction',
        detail: 'Deterministic extractors parse explicit claims',
        contract: 'CandidateRequirement[]',
        file: 'rules/extractors.ts',
      },
      {
        step: '02. Quote Span Map',
        detail: 'Normalized character-offset substring verification',
        contract: 'Confirmed | Unclear | Missing',
        file: 'rules/quoteVerifier.ts',
      },
      {
        step: '03. Conflict & Drift',
        detail: 'Intra-request contradiction & scope-baseline diff',
        contract: 'Contradiction[] + TrustSummary',
        file: 'rules/contradictions.ts',
      },
      {
        step: '04. Brief & Questions',
        detail: 'Confirmed-only deliverables + client clarifications',
        contract: 'Zod-validated Brief + Export',
        file: 'rules/specGenerator.ts',
      },
    ],
    metrics: [
      { label: 'Rule Modules', value: '29 TS Files' },
      { label: 'Test Suites', value: '30+ Vitest' },
      { label: 'API Handlers', value: '22 Endpoints' },
    ],
  },
  kernel: {
    id: 'kernel',
    tabLabel: 'KernelLab',
    title: 'KernelLab — CPU Scheduler & VirtualFS Runtime',
    badge: 'TypeScript Engine · In-Browser OS Lab',
    status: '6 Schedulers · 0 Backend',
    repoUrl: 'https://github.com/adarshmore19/Kernel-Lab',
    demoUrl: 'https://kernellab.vercel.app',
    pipeline: [
      {
        step: '01. Process Queue',
        detail: 'Arrival & burst matrix sorted into ready queue',
        contract: 'Process[] + Quantum',
        file: 'src/engine/scheduling/index.ts',
      },
      {
        step: '02. Cycle Dispatcher',
        detail: 'FCFS / SJF / SRTF / RR / Priority state slicing',
        contract: 'TimeSliceRecord[]',
        file: 'src/engine/scheduling/algorithms/',
      },
      {
        step: '03. Gantt & Metrics',
        detail: 'Merged Gantt blocks + turnaround/wait averages',
        contract: 'SchedulingResult',
        file: 'src/engine/scheduling/metrics.ts',
      },
      {
        step: '04. VirtualFS Shell',
        detail: 'Sandboxed inode tree, permissions & pipe parser',
        contract: 'FSNode + ShellPipeline',
        file: 'src/engine/filesystem/VirtualFS.ts',
      },
    ],
    metrics: [
      { label: 'Algorithms', value: '6 Implemented' },
      { label: 'Execution', value: 'Deterministic' },
      { label: 'Unit Tests', value: '9 Vitest Suites' },
    ],
  },
  minilang: {
    id: 'minilang',
    tabLabel: 'MiniLang VM',
    title: 'MiniLang — Compiler & Stack Bytecode VM',
    badge: 'Java 21 · Maven · Zero External Deps',
    status: '36 Bytecode Opcodes',
    repoUrl: 'https://github.com/adarshmore19/Minilang',
    demoUrl: '',
    pipeline: [
      {
        step: '01. Lexical Scan',
        detail: 'Tokenizes identifiers, literals, OOP & control flow',
        contract: 'List<Token>',
        file: 'minilang/lexer/Lexer.java',
      },
      {
        step: '02. AST Parser',
        detail: 'Recursive-descent parser builds typed AST nodes',
        contract: 'List<Stmt> + Expr',
        file: 'minilang/parser/Parser.java',
      },
      {
        step: '03. 2-Pass Compiler',
        detail: 'Constant folding & jump-offset backpatching',
        contract: 'Bytecode Program (36 opcodes)',
        file: 'minilang/compiler/Compiler.java',
      },
      {
        step: '04. Stack VM',
        detail: 'Call frames, exception handlers & Plot/Turtle output',
        contract: 'MAX_CALL_STACK_DEPTH=1000',
        file: 'minilang/vm/VM.java',
      },
    ],
    metrics: [
      { label: 'Instruction Set', value: '36 Opcodes' },
      { label: 'Test Coverage', value: '8 JUnit 5 Suites' },
      { label: 'Runtime Deps', value: '0 External' },
    ],
  },
};

/**
 * Compact Project-to-Technology Experience Mapping (verified from repo manifests & code).
 * Intentionally avoids duplicating Featured Project descriptions.
 */
export const projectTechExperience = [
  {
    id: 'careos-saathi',
    project: 'CareOS Saathi',
    category: 'Full-Stack & GovTech Engineering',
    period: '2026',
    ownership: 'Independent Repository',
    accent: 'var(--accent-secondary)',
    technologies: [
      'Next.js 15',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'Supabase',
      'Supabase RLS',
      'Alembic',
      'GitHub Actions',
    ],
  },
  {
    id: 'spastata',
    project: 'Spastata',
    category: 'Application Engineering',
    period: '2026',
    ownership: 'Team Lead — CodeAstra',
    accent: 'var(--accent-cyan)',
    technologies: [
      'React 19',
      'Vite',
      'TypeScript',
      'Vercel Serverless',
      'Supabase',
      'PostgreSQL',
      'Vitest',
      'Deterministic rules engine',
    ],
  },
  {
    id: 'prism',
    project: 'PRISM',
    category: 'Backend & Verification Engineering',
    period: '2026',
    ownership: 'Team / Fork Contribution (Backend & Cloud Deploy extending AnujRAuti/PRISM)',
    accent: 'var(--accent-cyan)',
    technologies: [
      'Python',
      'FastAPI',
      'Alembic',
      'PostgreSQL',
      'PostGIS',
      'Redis',
      'Docker',
      'React PWA',
    ],
  },
  {
    id: 'kernel-lab',
    project: 'KernelLab',
    category: 'Operating Systems & Systems Engineering',
    period: '2025 – 2026',
    ownership: 'Independent Repository',
    accent: 'var(--accent-hover)',
    technologies: [
      'TypeScript',
      'React 19',
      'CPU Scheduling',
      'Operating Systems',
      'Process Simulation',
      'Virtual Filesystem',
      'Vitest',
    ],
  },
  {
    id: 'minilang',
    project: 'MiniLang',
    category: 'Compiler & Programming Language Engineering',
    period: '2025 – 2026',
    ownership: 'Independent Repository',
    accent: 'var(--accent-highlight)',
    technologies: [
      'Java 21',
      'Compiler Design',
      'Lexical Analysis',
      'Recursive-Descent Parsing',
      'Bytecode',
      'Stack Virtual Machine',
      'JUnit 5',
    ],
  },
];

export const capabilityGroups = [
  {
    domain: 'Full-Stack & Monorepo Systems',
    code: 'FS-01',
    summary: 'End-to-end typed web platforms, SSR authentication, and multi-tenant data isolation.',
    technologies: [
      {
        name: 'Next.js 15 & React 19',
        role: 'App Router workspaces, SSR auth middleware, interactive simulations, and PWA views',
        projects: ['careos-saathi', 'spastata', 'kernel-lab', 'prism'],
      },
      {
        name: 'TypeScript (Strict)',
        role: 'Shared monorepo contracts, deterministic rules engines, and OS scheduling simulators',
        projects: ['careos-saathi', 'spastata', 'kernel-lab'],
      },
      {
        name: 'FastAPI (Async Python)',
        role: 'Layered endpoints, dependency-injected authz, asyncpg pooling, and background workers',
        projects: ['careos-saathi', 'prism'],
      },
      {
        name: 'Vercel Serverless & Zod',
        role: 'Schema-validated API endpoints, rate limiting, and demo/live store orchestration',
        projects: ['spastata'],
      },
    ],
  },
  {
    domain: 'Databases, Security & Cloud',
    code: 'SEC-02',
    summary: 'Schema migrations, row-level access control, containerization, and automated CI checks.',
    technologies: [
      {
        name: 'PostgreSQL & Supabase RLS',
        role: '25-table FORCE Row-Level Security, private document vaults, and JWKS JWT verification',
        projects: ['careos-saathi', 'spastata', 'prism'],
      },
      {
        name: 'Alembic & SQLAlchemy 2',
        role: 'Versioned async database migrations and clean repository-pattern queries',
        projects: ['careos-saathi', 'prism'],
      },
      {
        name: 'Docker & Compose',
        role: 'Multi-service local/production parity for web, API, PostgreSQL, and Redis/Valkey',
        projects: ['careos-saathi', 'prism'],
      },
      {
        name: 'GitHub Actions CI',
        role: 'Automated Ruff lint, Pytest, Vitest, TypeScript check, and Alembic offline DDL checks',
        projects: ['careos-saathi'],
      },
    ],
  },
  {
    domain: 'Compilers, OS & Verification Engines',
    code: 'SYS-03',
    summary: 'Deterministic parsers, bytecode virtual machines, scheduling algorithms, and quote verifiers.',
    technologies: [
      {
        name: 'Java 21 & Stack VMs',
        role: 'Lexer, recursive-descent AST parser, 2-pass compiler, 36 opcodes, and embedded HTTP IDE',
        projects: ['minilang'],
      },
      {
        name: 'Deterministic Rules & NLP',
        role: 'Normalized character-offset quote verification, contradiction checks, and scheme eligibility rules',
        projects: ['spastata', 'careos-saathi'],
      },
      {
        name: 'OS Scheduling & VirtualFS',
        role: '6 CPU scheduling engines, POSIX-like inode permissions, and memory replacement labs',
        projects: ['kernel-lab'],
      },
      {
        name: 'Evidence Integrity Signals',
        role: 'Cryptographic hashing, temporal/GIS validation, perceptual similarity, and audit ledgers',
        projects: ['prism'],
      },
    ],
  },
  {
    domain: 'Testing, UI Motion & Accessibility',
    code: 'QA-04',
    summary: 'Automated unit/E2E verification, WCAG-aware layouts, and restrained interactive motion.',
    technologies: [
      {
        name: 'Pytest & JUnit 5',
        role: 'RLS/JWT security integration tests, compiler/VM unit suites, and migration checks',
        projects: ['careos-saathi', 'minilang', 'prism'],
      },
      {
        name: 'Vitest & Playwright',
        role: '30+ brief-verifier unit tests, CPU scheduler validation, and UI workflow tests',
        projects: ['spastata', 'kernel-lab', 'careos-saathi'],
      },
      {
        name: 'Tailwind CSS v4 & Framer Motion',
        role: 'Token-driven glass interfaces, layout transitions, and reduced-motion compliance',
        projects: ['kernel-lab', 'careos-saathi', 'spastata'],
      },
      {
        name: 'Web Audio API & SVG',
        role: 'Zero-dependency audio cues (opt-in) and interactive SVG architecture/Gantt visualizations',
        projects: ['kernel-lab', 'minilang'],
      },
    ],
  },
];

export const educationRecord = {
  sectionHeading: 'Higher Education',
  degree: 'Integrated B.Tech in Computer Science Engineering',
  institution: 'MIT World Peace University (MIT-WPU)',
  duration: '2024 – 2030 (Expected)',
  cgpa: '8.07/10',
};
