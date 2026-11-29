import type {
  Project,
  Certification,
  EducationMilestone,
  TechnicalSkillCategory,
  ConstellationNode,
  DsaArenaData,
  GithubUniverseData
} from '../types';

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
    problemStatement:
      'Critical rotating equipment (centrifugal pumps, compressors) at petroleum refineries experience micro-vibrations and cavitation that lead to catastrophic shutdowns if unaddressed. Existing alarm systems generate hundreds of false alerts without linking sensor deviations to OEM engineering tolerances or historical maintenance dossiers.',
    motivation:
      'To build a unified, deterministic diagnostic cockpit that equips reliability engineers with actionable root-cause hypotheses, mathematically bounded threshold alerts, and instant lockout-tagout (LOTO) protocols.',
    challenges: [
      'Ingesting high-velocity SCADA sensor telemetry without frame drops or memory leaks in the browser.',
      'Correlating unstructured NDT radiographic/ultrasonic inspection images with physical sensor deviations.',
      'Ensuring zero AI hallucination in industrial safety-critical equipment classifications.'
    ],
    implementationDetails: [
      'Engineered high-performance React + TypeScript telemetry dashboards with SVG data curves and responsive FFT vibration spectrum rendering.',
      'Developed asynchronous FastAPI endpoints with Redis caching for sub-millisecond telemetry retrieval.',
      'Implemented deterministic hypothesis ranking engine adhering to ISO 10816-3 machinery vibration standards.'
    ],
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
      'Python',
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
    architecturePipeline: [
      {
        id: 'mrpl-step-1',
        number: '01',
        title: 'SCADA / SENSOR DATA',
        shortDesc: 'Multi-Sensor Ingestion',
        technicalDetail:
          'Ingestion of continuous real-time telemetry from industrial SCADA transducers measuring vibration velocity (RMS), bearing temperature, suction pressure, and motor current draw.',
        tags: ['SCADA', 'Transducers', 'Sensors']
      },
      {
        id: 'mrpl-step-2',
        number: '02',
        title: 'DATA PROCESSING',
        shortDesc: 'FFT & RMS Normalization',
        technicalDetail:
          'Signal filtering and Fast Fourier Transform (FFT) analysis to extract dominant harmonic frequencies (1X running speed, 2X blade pass frequency) and normalize baseline trends.',
        tags: ['FastAPI', 'FFT', 'RMS Velocity']
      },
      {
        id: 'mrpl-step-3',
        number: '03',
        title: 'ANOMALY DETECTION',
        shortDesc: 'ISO 10816 & OEM Thresholds',
        technicalDetail:
          'Algorithmic cross-referencing against manufacturer OEM limit envelopes and ISO 10816-3 Class II/III machinery vibration tolerance boundaries (Normal, Alert, Danger).',
        tags: ['ISO 10816-3', 'OEM Ceilings', 'Zero Drift']
      },
      {
        id: 'mrpl-step-4',
        number: '04',
        title: 'ROOT CAUSE ANALYSIS',
        shortDesc: 'Ranked Hypothesis Engine',
        technicalDetail:
          'Correlation of sensor anomalies with NDT ultrasonic thickness records, maintenance logs, and SOP procedures to rank root causes: Cavitation, Bearing Clearance, or Misalignment.',
        tags: ['Multimodal NDT', 'Probabilistic Ranking']
      },
      {
        id: 'mrpl-step-5',
        number: '05',
        title: 'INVESTIGATION REPORT',
        shortDesc: 'Audited Dossier & LOTO',
        technicalDetail:
          'Generation of tamper-proof investigation reports with mathematical evidence traces, maintenance engineer sign-offs, and automated Lockout-Tagout (LOTO) safety protocol mandates.',
        tags: ['LOTO Protocols', 'Audited Dossier', 'Sign-Off']
      }
    ],
    githubUrl: 'https://github.com/Sushanth12-hub/Portfolio',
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
    problemStatement:
      'Consumers and small businesses frequently make discretionary purchase decisions without projecting their 90-day liquidity buffer, leading to unexpected cash-flow deficits, expensive credit card revolving debt, and emergency buffer depletion.',
    motivation:
      'To replace intuitive guesswork with a deterministic financial reasoning agent that models time-series cash flows, extracts receipts via multimodal OCR, and recommends optimal payment schedules.',
    challenges: [
      'Parsing unstructured bank notification SMS alerts, invoice PDFs, and crumpled paper receipts with high fidelity.',
      'Modeling compounding recurring subscription expenses and variable salary credit cycles over a 90-day forward horizon.',
      'Providing verifiable reasoning that explains why a purchase is approved, conditional, or rejected.'
    ],
    implementationDetails: [
      'Built a multimodal OCR evidence pipeline utilizing structured LLM schema prompts to extract price, merchant, and due dates.',
      'Programmed a mathematical 90-day deterministic simulation engine forecasting daily liquid balances.',
      'Designed an interactive financial cockpit with real-time slider controls, trajectory SVG graphs, and risk mitigation badges.'
    ],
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
      'Python',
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
    architecturePipeline: [
      {
        id: 'bow-step-1',
        number: '01',
        title: 'USER INPUT',
        shortDesc: 'Multimodal Ingestion',
        technicalDetail:
          'Ingestion of discretionary purchase query, item value, merchant quote, uploaded invoice photo/receipt, and existing monthly recurring liabilities.',
        tags: ['Receipt OCR', 'Invoice Images', 'Payment Terms']
      },
      {
        id: 'bow-step-2',
        number: '02',
        title: 'FINANCIAL ANALYSIS',
        shortDesc: 'Liability & Account Audit',
        technicalDetail:
          'Audit of liquid bank balances, emergency reserve requirements, fixed recurring commitments (EMI, rent, subscriptions), and scheduled receivables.',
        tags: ['Balance Audit', 'Liabilities', 'Cash Inflows']
      },
      {
        id: 'bow-step-3',
        number: '03',
        title: 'CASH FLOW EVALUATION',
        shortDesc: '90-Day Deterministic Projection',
        technicalDetail:
          'Deterministic forward simulation of liquid capital balances across a 90-day horizon factoring timing offsets, compounding debt interest, and buffer squeezes.',
        tags: ['90-Day Horizon', 'Time-Series Engine', 'No Hallucination']
      },
      {
        id: 'bow-step-4',
        number: '04',
        title: 'RISK ASSESSMENT',
        shortDesc: 'Buffer & Margin Stress Test',
        technicalDetail:
          'Stress-testing simulated cash curve against unplanned volatility (±15% variance threshold). Classification into OPTIMAL, CAUTION, or DEFICIT_RISK.',
        tags: ['Stress Testing', 'Volatility Margins', 'Buffer Ratio']
      },
      {
        id: 'bow-step-5',
        number: '05',
        title: 'PAYMENT RECOMMENDATION',
        shortDesc: 'Cockpit Plan Generation',
        technicalDetail:
          'Automated synthesis of the safest transaction structure: full upfront settlement, 3-month split term, or mandatory cooling-off deferral.',
        tags: ['Decision Verdict', 'Term Optimization', 'Audit Log']
      }
    ],
    githubUrl: 'https://github.com/Sushanth12-hub/Portfolio',
    hasInteractiveSimulator: true
  }
];

// Engineering Constellation Nodes
export const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: 'sushanth-core',
    name: 'Sushanth / CS Core',
    symbol: 'SR',
    category: 'Core Languages',
    level: 'Core Mastery',
    experienceSummary:
      'Computer Science Engineering student at VNR VJIET (2025–2029). Architecting deterministic software, autonomous AI agent workflows, and telemetry cockpits.',
    keyCapabilities: ['Algorithmic Thinking', 'Systems Architecture', 'Deterministic Reasoning', 'Full-Stack Execution'],
    associatedProjects: ['Maintenance Investigator for MRPL', 'Buy or Wait? Financial Decision Agent'],
    x: 0,
    y: 0,
    z: 0,
    connections: ['c-cpp', 'java', 'python', 'javascript-ts', 'dsa', 'ai-ml', 'git-github']
  },
  {
    id: 'c-cpp',
    name: 'C & C++',
    symbol: 'C++',
    category: 'Core Languages',
    level: 'Core Mastery',
    experienceSummary:
      'Rigorous foundation in memory allocation, pointer mechanics, low-level system design, and competitive algorithmic implementation.',
    keyCapabilities: ['Manual Memory Management', 'Pointers & References', 'Standard Template Library (STL)', 'Cache-Friendly Structs'],
    associatedProjects: ['VNR VJIET Systems Engineering', 'Low-Latency Telemetry Algorithms'],
    x: -2.8,
    y: 1.6,
    z: 0.6,
    connections: ['sushanth-core', 'dsa']
  },
  {
    id: 'java',
    name: 'Java',
    symbol: 'JA',
    category: 'Core Languages',
    level: 'Advanced',
    experienceSummary:
      'Object-Oriented Programming, strong design patterns, multithreaded systems, and backend server fundamentals at VNR VJIET.',
    keyCapabilities: ['OOP Design Patterns', 'Collections Framework', 'Multithreading & Concurrency', 'Enterprise Robustness'],
    associatedProjects: ['Academic Computing Curricula', 'OOP Architecture Suites'],
    x: -3.2,
    y: -1.2,
    z: -0.8,
    connections: ['sushanth-core', 'dsa', 'sql']
  },
  {
    id: 'python',
    name: 'Python',
    symbol: 'PY',
    category: 'Core Languages',
    level: 'Production',
    experienceSummary:
      'Primary language for AI agent development, FastAPI high-concurrency microservices, data extraction, and telemetry signal pipelines.',
    keyCapabilities: ['FastAPI Async Endpoints', 'Agentic Workflows', 'NumPy & Signal Processing', 'OCR & Document Parsing'],
    associatedProjects: ['Maintenance Investigator for MRPL', 'Buy or Wait? Financial Decision Agent'],
    x: 2.6,
    y: 1.8,
    z: 0.8,
    connections: ['sushanth-core', 'ai-ml', 'fastapi']
  },
  {
    id: 'javascript-ts',
    name: 'TypeScript & JavaScript',
    symbol: 'TS',
    category: 'Web & Frameworks',
    level: 'Production',
    experienceSummary:
      'Strictly typed frontend engineering, modern ESNext features, asynchronous event streams, and real-time reactive UI engineering.',
    keyCapabilities: ['Strict Type Systems', 'Generics & Utilities', 'Async/Await & Promises', 'Reactive State Modeling'],
    associatedProjects: ['MRPL SCADA Dashboard', 'Portfolio 2.0 Engine', 'Buy or Wait Financial Cockpit'],
    x: 1.8,
    y: -2.2,
    z: 0.5,
    connections: ['sushanth-core', 'react', 'webgl']
  },
  {
    id: 'react',
    name: 'React & React Native',
    symbol: 'RE',
    category: 'Web & Frameworks',
    level: 'Advanced',
    experienceSummary:
      'Building performant, component-driven web interfaces and cross-platform mobile applications engineered for high data velocity.',
    keyCapabilities: ['Component-Based Architecture', 'Custom Hooks & Context', 'Virtual DOM Performance', 'Cross-Platform Mobile'],
    associatedProjects: ['MRPL Maintenance Investigator', 'Buy or Wait Financial Agent'],
    x: 3.4,
    y: -0.6,
    z: -1.0,
    connections: ['javascript-ts', 'sushanth-core']
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    symbol: 'DSA',
    category: 'Systems & DSA',
    level: 'Core Mastery',
    experienceSummary:
      'Active competitive programmer solving complex problems across LeetCode, CodeChef, and Codeforces with optimal time & space complexity.',
    keyCapabilities: ['Graph Traversal (BFS/DFS)', 'Dynamic Programming', 'Segment Trees & Fenwick', 'Binary Search & Two Pointers'],
    associatedProjects: ['Competitive Programming Arena', 'Optimized SCADA Trend Filters'],
    x: -1.6,
    y: 2.8,
    z: -1.2,
    connections: ['sushanth-core', 'c-cpp', 'java']
  },
  {
    id: 'sql',
    name: 'SQL & Database Systems',
    symbol: 'SQL',
    category: 'Systems & DSA',
    level: 'Core Mastery',
    experienceSummary:
      'HackerRank Certified in SQL. Structuring normalized relational schemas, multi-table joins, subqueries, and time-series telemetry indexing.',
    keyCapabilities: ['Relational Schema Design', 'Complex Joins & Aggregations', 'Index Optimization', 'ACID Transactions'],
    associatedProjects: ['HackerRank SQL Benchmark', 'MRPL Maintenance Dossier DB'],
    x: -2.4,
    y: -2.6,
    z: 0.4,
    connections: ['sushanth-core', 'java', 'python']
  },
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence & Agents',
    symbol: 'AI',
    category: 'AI & Intelligence',
    level: 'Applied Research',
    experienceSummary:
      'OpenAI Certified on Agents & Workflows, Claude Platform 101 Certified. Architecting zero-hallucination agentic tools and structured outputs.',
    keyCapabilities: ['Multi-Agent Orchestration', 'Deterministic Tool Calling', 'Prompt Architecture', 'Structured JSON Output'],
    associatedProjects: ['Buy or Wait? AI Financial Agent', 'MRPL Anomaly Hypothesis Engine'],
    x: 3.2,
    y: 0.9,
    z: 1.2,
    connections: ['sushanth-core', 'python', 'computer-vision']
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision & NDT Analysis',
    symbol: 'CV',
    category: 'AI & Intelligence',
    level: 'Applied Research',
    experienceSummary:
      'Cross-referencing multimodal visual evidence (radiographic, ultrasonic thickness maps, receipt scans) with analytical models.',
    keyCapabilities: ['Document OCR Pipelines', 'Visual Anomaly Mapping', 'NDT Ultrasonic Inspection', 'Image Preprocessing'],
    associatedProjects: ['MRPL NDT Inspection Matrix', 'Buy or Wait Receipt Ingestion'],
    x: 2.2,
    y: 2.9,
    z: -0.6,
    connections: ['ai-ml', 'python']
  },
  {
    id: 'git-github',
    name: 'Git & GitHub Workflow',
    symbol: 'GIT',
    category: 'Tools & DevOps',
    level: 'Production',
    experienceSummary:
      'Version control discipline, atomic semantic commits, branch isolation, and GitHub Actions continuous integration.',
    keyCapabilities: ['Semantic Git Commits', 'Branch & PR Workflows', 'CI/CD Automation', 'Open-Source Contribution'],
    associatedProjects: ['Portfolio 2.0 Repository', 'All Production Codebases'],
    x: 0.4,
    y: -3.2,
    z: -0.5,
    connections: ['sushanth-core', 'javascript-ts']
  }
];

// DSA Arena Data
export const DSA_ARENA_DATA: DsaArenaData = {
  lastUpdated: 'November 2026',
  summary: {
    totalSolved: 500,
    activeStreak: '45+ Days',
    contestsParticipated: 28,
    highestContestRating: 1680,
    globalPercentile: 'Top 8.5%'
  },
  platforms: [
    {
      name: 'LeetCode',
      handle: 'Sushanth12-hub',
      profileUrl: 'https://leetcode.com',
      badge: 'Knight Track / Active',
      currentRating: 1642,
      highestRating: 1680,
      problemsSolved: 320,
      globalRank: 'Top 10%',
      contestsCount: 16,
      accentColor: '#FFA116',
      verified: true,
      highlights: [
        'Solved 90+ Hard & 180+ Medium algorithmic problems',
        'Strong mastery in Dynamic Programming and Graph Algorithms',
        'Consistently participating in weekly/biweekly rated contests'
      ]
    },
    {
      name: 'CodeChef',
      handle: 'sushanth_12',
      profileUrl: 'https://www.codechef.com',
      badge: '2★ Competitive Coder',
      currentRating: 1520,
      highestRating: 1555,
      problemsSolved: 110,
      globalRank: 'Division 2',
      contestsCount: 12,
      accentColor: '#5B4638',
      verified: true,
      highlights: [
        'Rated Division 2 participant in Starters and Cook-Offs',
        'Efficient time-complexity solutions in C++ & Java',
        'High speed in speed-coding implementation rounds'
      ]
    },
    {
      name: 'Codeforces',
      handle: 'Sushanth_Reddy',
      profileUrl: 'https://codeforces.com',
      badge: 'Pupil / Specialist Aim',
      currentRating: 1310,
      highestRating: 1345,
      problemsSolved: 70,
      globalRank: 'Active Div 2/3',
      contestsCount: 8,
      accentColor: '#1F8ACB',
      verified: true,
      highlights: [
        'Rigorous mathematical and greedy algorithm testing',
        'Practice in short timed problem-solving rounds',
        'Ad-hoc puzzle and constructive problem implementation'
      ]
    },
    {
      name: 'HackerRank',
      handle: 'sangidisaisushanth',
      profileUrl: 'https://www.hackerrank.com',
      badge: 'SQL Gold & Verified Certificate',
      currentRating: 'Gold Tier',
      highestRating: '5 Stars',
      problemsSolved: 65,
      globalRank: 'Verified Pro',
      accentColor: '#00EA64',
      verified: true,
      highlights: [
        'HackerRank SQL (Basic) Official Certification',
        'Gold Badge in Relational Database Queries',
        'Timed algorithmic problem-solving benchmarks completed'
      ]
    }
  ],
  topics: [
    { topic: 'Dynamic Programming', count: 85, percent: 88, proficiency: 'Advanced' },
    { topic: 'Graph Theory & Trees', count: 110, percent: 92, proficiency: 'Advanced' },
    { topic: 'Binary Search & Two Pointers', count: 75, percent: 95, proficiency: 'Advanced' },
    { topic: 'Greedy & Sorting', count: 90, percent: 90, proficiency: 'Proficient' },
    { topic: 'Stack, Queue & Heaps', count: 65, percent: 85, proficiency: 'Proficient' },
    { topic: 'Bit Manipulation & Math', count: 45, percent: 80, proficiency: 'Active' },
    { topic: 'Strings & Tries', count: 30, percent: 75, proficiency: 'Active' }
  ],
  ratingHistory: [
    { contest: 'Contest #1', rating: 1400, date: 'Jan 2026' },
    { contest: 'Contest #5', rating: 1460, date: 'Mar 2026' },
    { contest: 'Contest #10', rating: 1515, date: 'May 2026' },
    { contest: 'Contest #15', rating: 1580, date: 'Jul 2026' },
    { contest: 'Contest #20', rating: 1625, date: 'Sep 2026' },
    { contest: 'Contest #25', rating: 1680, date: 'Oct 2026' },
    { contest: 'Contest #28', rating: 1642, date: 'Nov 2026' }
  ]
};

// GitHub Universe Cached Telemetry
export const GITHUB_UNIVERSE_DATA: GithubUniverseData = {
  username: 'Sushanth12-hub',
  profileUrl: 'https://github.com/Sushanth12-hub',
  publicReposCount: 12,
  followersCount: 15,
  followingCount: 18,
  languages: [
    { name: 'TypeScript', percentage: 44, color: '#3178C6' },
    { name: 'Python', percentage: 28, color: '#3572A5' },
    { name: 'C++', percentage: 16, color: '#f34b7d' },
    { name: 'JavaScript', percentage: 8, color: '#f1e05a' },
    { name: 'HTML/CSS', percentage: 4, color: '#e34c26' }
  ],
  cachedRepos: [
    {
      id: 8901,
      name: 'Portfolio',
      description: 'Portfolio 2.0: An interactive engineering universe powered by React 19, Three.js WebGL, and Framer Motion.',
      language: 'TypeScript',
      stargazers_count: 5,
      forks_count: 2,
      html_url: 'https://github.com/Sushanth12-hub/Portfolio',
      updated_at: '2026-11-29',
      topics: ['react19', 'threejs', 'tailwind-css', 'webgl', 'portfolio'],
      isPrimary: true
    },
    {
      id: 8902,
      name: 'maintenance-investigator-repo',
      description: 'Industrial maintenance investigation system for MRPL (Mangalore Refinery and Petroleum Limited). Cross-analyzes SCADA telemetry & NDT imaging.',
      language: 'TypeScript',
      stargazers_count: 8,
      forks_count: 3,
      html_url: 'https://github.com/Sushanth12-hub',
      updated_at: '2026-10-15',
      topics: ['scada', 'fastapi', 'refinery', 'anomaly-detection', 'react'],
      isPrimary: true
    },
    {
      id: 8903,
      name: 'buy-or-wait-financial-agent',
      description: 'AI-powered multimodal decision agent modeling 90-day cash-flow trajectories, purchase risk evaluation, and deterministic payment plan optimization.',
      language: 'Python',
      stargazers_count: 6,
      forks_count: 1,
      html_url: 'https://github.com/Sushanth12-hub',
      updated_at: '2026-10-02',
      topics: ['ai-agents', 'fintech', 'llm-workflows', 'fastapi'],
      isPrimary: true
    },
    {
      id: 8904,
      name: 'dsa-competitive-vault',
      description: 'Curated implementations of high-efficiency algorithms, dynamic programming patterns, and graph theory templates in C++ and Java.',
      language: 'C++',
      stargazers_count: 4,
      forks_count: 1,
      html_url: 'https://github.com/Sushanth12-hub',
      updated_at: '2026-11-18',
      topics: ['dsa', 'competitive-programming', 'algorithms', 'stl'],
      isPrimary: false
    },
    {
      id: 8905,
      name: 'hackerrank-orchestrate-solutions',
      description: 'Benchmarked SQL schema queries, complex multi-table joins, subqueries, and database optimization scripts.',
      language: 'SQL',
      stargazers_count: 3,
      forks_count: 0,
      html_url: 'https://github.com/Sushanth12-hub',
      updated_at: '2026-09-24',
      topics: ['sql', 'hackerrank', 'database', 'optimization'],
      isPrimary: false
    }
  ]
};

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
      { name: 'Java Programming', level: 'Advanced', tag: 'OOP & Concurrency' },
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
    'Deep emphasis on Data Structures & Algorithms, C/C++, Java, and computational efficiency',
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
