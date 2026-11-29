import type { Project, Certification, EducationMilestone, TechnicalSkillCategory } from '../types';

export const PERSONAL_INFO = {
  fullName: 'Sangidi Sai Sushanth Reddy',
  displayName: 'Sushanth Reddy',
  firstName: 'Sushanth',
  lastName: 'Reddy',
  tagline: 'Software Engineering × Artificial Intelligence × Decision Systems',
  role: 'AI Systems & Full-Stack Software Engineer',
  institution: 'VNR VJIET, Hyderabad',
  degree: 'Computer Science Engineering',
  location: 'Hyderabad, India',
  coordinates: '17.3850° N, 78.4867° E',
  email: 'sangidisaisushanthreddy3107@gmail.com',
  phone: '+91 7013273491',
  github: 'https://github.com/Sushanth12-hub',
  githubHandle: 'Sushanth12-hub',
  linkedin: 'https://linkedin.com/in/sangidi-sai-sushanth-reddy-900935381',
  linkedinHandle: 'sangidi-sai-sushanth-reddy',
  status: 'Open to High-Impact Engineering Roles',
  summary:
    'Computer Science undergraduate at VNR VJIET with a strong foundation in software development, Data Structures & Algorithms, and C/C++. Hands-on experience with React, TypeScript, FastAPI, and Autonomous AI Agent Workflows through industrial-grade application development. Passionate about building responsive, user-friendly applications and solving real-world telemetry and decision problems through technology.',
  stats: [
    { label: 'Deterministic Projection', value: '90-Day', note: 'Cash-flow modeling engine' },
    { label: 'Industrial Telemetry', value: '4-Stream', note: 'SCADA, OEM, NDT, Records' },
    { label: 'Evidence Tracing', value: '100%', note: 'Audit-backed anomaly detection' },
    { label: 'Core AI Certifications', value: '3+', note: 'OpenAI, Claude, HackerRank' },
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'mrpl-investigator',
    title: 'Maintenance Investigator for MRPL',
    subtitle: 'Industrial AI Anomaly Detection & Telemetry Cockpit',
    tagline: 'Mangalore Refinery and Petroleum Limited (MRPL)',
    client: 'Mangalore Refinery & Petrochemicals Ltd',
    category: 'Industrial AI / SCADA Systems',
    year: '2026',
    overview:
      'An enterprise AI-powered industrial maintenance platform engineered for Mangalore Refinery and Petroleum Limited (MRPL). It cross-analyzes real-time SCADA telemetry, historical maintenance records, OEM vibration limits, and NDT (Non-Destructive Testing) imaging to detect equipment anomalies, generate root-cause hypotheses, and deliver evidence-backed investigation reports with zero hallucinations.',
    bulletPoints: [
      'Engineered the React + TypeScript frontend with reusable high-fidelity components, interactive telemetry dashboards, and live vibration graphs.',
      'Constructed evidence traces and contradiction-alert modules connecting physical sensor deviations directly to OEM threshold breach calculations.',
      'Integrated high-throughput REST endpoints powered by a FastAPI backend to stream live refinery telemetry and NDT visual inspection matrices.',
      'Built ranked hypothesis scoring system that correlates bearing wear, cavitation, and thermal degradation with historical SOP procedures.'
    ],
    techStack: [
      'React',
      'TypeScript',
      'FastAPI',
      'SCADA Telemetry',
      'Component-Based UI',
      'REST APIs',
      'Evidence Auditing',
      'NDT Vision Analysis'
    ],
    images: {
      hero: '/assets/mrpl_dashboard.png',
      thumbnails: [
        '/assets/mrpl_scada.png',
        '/assets/mrpl_vision.png',
        '/assets/mrpl_hypotheses.png',
        '/assets/mrpl_cockpit.png',
        '/assets/mrpl_dossier.png'
      ]
    },
    metrics: [
      { label: 'Telemetry Streams', value: 'SCADA + OEM' },
      { label: 'Anomaly Detection', value: 'Real-Time' },
      { label: 'Evidence Backing', value: 'Deterministic' },
      { label: 'Target Facility', value: 'MRPL Refinery' }
    ],
    architectureHighlights: [
      'Real-time SCADA sensor vibration and temperature stream ingestion pipeline',
      'Automated NDT ultrasonic/radiographic imagery cross-referencing',
      'Lockout-Tagout (LOTO) safety protocol adherence and contradiction auditor',
      'Sub-second telemetry rendering with responsive SVG data curves'
    ],
    githubUrl: 'https://github.com/Sushanth12-hub',
    hasInteractiveSimulator: true
  },
  {
    id: 'buy-or-wait',
    title: 'Buy or Wait? Financial Decision Agent',
    subtitle: 'Multimodal Cash-Flow Simulator & Autonomous Purchase Cockpit',
    tagline: 'Autonomous AI Financial Reasoning Engine',
    category: 'Agentic Workflows / FinTech AI',
    year: '2026',
    overview:
      'An AI-powered autonomous financial decision agent that analyzes liquid balances, recurring expenses, pending liabilities, incoming revenue streams, payment installments, SMS receipts, and document images to determine the exact safety margin of discretionary purchases with quantitative certainty.',
    bulletPoints: [
      'Architected a multimodal evidence pipeline that ingests invoice photos, bank alert receipts, and payment schedules with OCR validation.',
      'Developed a deterministic 90-day cash-flow trajectory simulator that models liquid liquidity curves under variable expense scenarios.',
      'Built a flexible payment-plan optimization engine recommending optimal split terms, interest impact, and emergency reserve buffering.',
      'Designed an interactive financial cockpit with visual trajectory projections, evidence auditing trails, and automated validation badges.'
    ],
    techStack: [
      'Autonomous Agents',
      'LLM Workflows',
      'React',
      'TypeScript',
      'FastAPI',
      'Multimodal Pipelines',
      'Deterministic Simulation',
      'MongoDB'
    ],
    images: {
      hero: '/assets/mrpl_cockpit.png',
      thumbnails: [
        '/assets/mrpl_dossier.png',
        '/assets/mrpl_scada.png',
        '/assets/mrpl_dashboard.png'
      ]
    },
    metrics: [
      { label: 'Simulation Horizon', value: '90 Days' },
      { label: 'Reasoning Mode', value: 'Deterministic' },
      { label: 'Input Channels', value: 'Multimodal' },
      { label: 'Risk Mitigation', value: 'Automated' }
    ],
    architectureHighlights: [
      'Zero-hallucination deterministic cash-flow forecasting algorithm',
      'Multimodal OCR & receipt verification pipeline',
      'Safe purchase thresholds calculation factoring inflation & recurring debts',
      'Interactive trajectory scrubbing cockpit with live scenario comparison'
    ],
    githubUrl: 'https://github.com/Sushanth12-hub',
    hasInteractiveSimulator: true
  }
];

export const TECHNICAL_ARSENAL: TechnicalSkillCategory[] = [
  {
    number: '01',
    category: 'AUTONOMOUS AGENTS & AI WORKFLOWS',
    description:
      'Designing goal-directed autonomous agents, deterministic tool pipelines, and multimodal reasoning architectures certified by OpenAI and Claude.',
    skills: [
      { name: 'Agents & Workflows', level: 'Advanced', tag: 'OpenAI Certified' },
      { name: 'LLM Integration & Orchestration', level: 'Production', tag: 'Claude / GPT-4o' },
      { name: 'Multimodal Evidence Ingestion', level: 'Core', tag: 'Vision & Documents' },
      { name: 'FastAPI Backend Services', level: 'Production', tag: 'Async REST' },
      { name: 'Automated Evidence Auditing', level: 'Specialist', tag: 'Zero Hallucination' }
    ]
  },
  {
    number: '02',
    category: 'FULL-STACK & REACT ECOSYSTEM',
    description:
      'Building responsive, component-driven user interfaces and mobile applications engineered for high data velocity and real-time interactive telemetry.',
    skills: [
      { name: 'React (Web)', level: 'Advanced', tag: 'Modern Hooks & Architecture' },
      { name: 'React Native (Mobile)', level: 'Skilled', tag: 'Cross-Platform UI' },
      { name: 'TypeScript', level: 'Proficient', tag: 'Strict Typing' },
      { name: 'Component-Based UI', level: 'Mastery', tag: 'Design Systems' },
      { name: 'JavaScript (ESNext)', level: 'Expert', tag: 'Runtime Dynamics' }
    ]
  },
  {
    number: '03',
    category: 'DATA, SCATTER & BACKEND SYSTEMS',
    description:
      'Structuring reliable data persistence, SQL query execution, and high-performance server pipelines connecting frontends with analytical models.',
    skills: [
      { name: 'SQL & Relational DBs', level: 'Certified', tag: 'HackerRank Certified' },
      { name: 'MongoDB', level: 'Proficient', tag: 'Document Modeling' },
      { name: 'REST APIs Architecture', level: 'Production', tag: 'Contract-First' },
      { name: 'SCADA Telemetry Pipelines', level: 'Applied', tag: 'Industrial Streaming' },
      { name: 'Time-Series Modeling', level: 'Specialist', tag: 'Cash-Flow & Sensors' }
    ]
  },
  {
    number: '04',
    category: 'SYSTEMS & FOUNDATIONAL COMPUTING',
    description:
      'Deep grounding in algorithmic efficiency, computational complexity, memory management, and structured problem-solving.',
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Core Strength', tag: 'Efficiency & Optimization' },
      { name: 'C & C++', level: 'Core Foundation', tag: 'Systems & Memory' },
      { name: 'Problem Solving & Logic', level: 'Rigorous', tag: 'Algorithmic Thinking' },
      { name: 'Deterministic Simulation', level: 'Applied', tag: 'Predictive Modeling' }
    ]
  }
];

export const WORK_PROCESS = [
  {
    step: '01',
    title: 'DISCOVERY & TELEMETRY SCOPING',
    lead: 'Grounding the Problem Space',
    description:
      'I dissect raw problem requirements down to ground truth. Whether inspecting SCADA vibration sensors at MRPL or modeling recurring debit cycles, I map out exact data sources, edge constraints, and operational goals before writing a single line of code.',
    accent: false
  },
  {
    step: '02',
    title: 'ARCHITECTURE & DETERMINISTIC MODELING',
    lead: 'Zero-Hallucination Design',
    description:
      'I structure multi-agent workflows with strict deterministic guardrails. Agent decisions are bound to mathematical models, verified OEM specs, or cash-flow rules so outputs remain 100% auditable and reliable.',
    accent: true // Highlighted in vivid orange card just like reference!
  },
  {
    step: '03',
    title: 'HIGH-PERFORMANCE PRODUCTION',
    lead: 'Component Architecture & APIs',
    description:
      'I engineer modular React + TypeScript frontends backed by asynchronous FastAPI microservices. Clean component boundaries, responsive telemetry curves, and fluid micro-interactions deliver seamless user empowerment.',
    accent: false
  },
  {
    step: '04',
    title: 'RIGOROUS AUDITING & DEPLOYMENT',
    lead: 'Evidence Tracing & Validation',
    description:
      'Every system undergoes comprehensive verification. From contradiction detectors in refinery safety protocols to stress-testing 90-day cash projections against irregular spikes, precision is non-negotiable.',
    accent: false
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'openai-agents',
    title: 'OpenAI Certification on Agents and Workflows',
    issuer: 'OpenAI',
    badgeText: 'CERTIFIED AGENT ENGINEER',
    description:
      'Comprehensive validation on building autonomous multi-agent systems, deterministic tool use, function calling, state management, and production-grade LLM workflows.',
    verified: true
  },
  {
    id: 'claude-101',
    title: 'Claude Platform 101 Certification',
    issuer: 'Anthropic / Claude',
    badgeText: 'CLAUDE PLATFORM VERIFIED',
    description:
      'Rigorous training on prompt engineering, context window management, structured XML outputs, system prompt steering, and enterprise AI safety principles.',
    verified: true
  },
  {
    id: 'hackerrank-sql',
    title: 'SQL (Basic) Certified',
    issuer: 'HackerRank',
    badgeText: 'HACKERRANK CERTIFIED',
    description:
      'Demonstrated mastery of relational schema querying, multi-table joins, subqueries, grouping, and aggregation benchmarks under timed algorithmic conditions.',
    verified: true
  }
];

export const EDUCATION_DATA: EducationMilestone = {
  institution: 'Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology (VNR VJIET)',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  period: 'Aug 2025 — 2029',
  location: 'Hyderabad, Telangana, India',
  description:
    'Pursuing rigorous computer science fundamentals including Data Structures, Algorithms, Systems Architecture, and Database Systems while actively spearheading industrial AI projects and agentic software solutions.',
  highlights: [
    'Deep emphasis on Data Structures & Algorithms, C/C++, and computational efficiency',
    'Active engineering of real-world enterprise platforms (MRPL industrial maintenance)',
    'Specializing in LLM workflow architectures, telemetry dashboards, and reactive systems'
  ]
};

export const ENGINEERING_CREED = [
  {
    number: '01',
    statement: 'AI systems must be grounded in deterministic evidence, not speculative hallucination.'
  },
  {
    number: '02',
    statement: 'Complex telemetry should be presented with radical visual clarity and instantaneous comprehension.'
  },
  {
    number: '03',
    statement: 'High performance is not an optimization pass; it is an architectural prerequisite.'
  },
  {
    number: '04',
    statement: 'Every pixel, curve, and animation must serve an intentional purpose in the user’s cognitive journey.'
  }
];
