// Single source of truth for all portfolio content.
// Components import text, structured records, and links from this file.

// Current CV PDF lives at public/assets/aistudio/Soham_Resume_cdc56c87.pdf
export const RESUME_URL = '/assets/aistudio/Soham_Resume_cdc56c87.pdf';

export const siteMeta = {
  ownerName: 'Soham Mahata',
  brandLogoText: 'Soham',
  email: 'sohammahata1515@gmail.com',
  githubUrl: 'https://github.com/Lostzoro-15',
  linkedinUrl: 'https://www.linkedin.com/in/soham-mahata-9b774a256/',
  portraitUrl: '/assets/aistudio/Gemini_Generated_Image__1__f0668828.png',
  portraitAlt: 'Portrait of Soham Mahata in a dark navy suit and burgundy tie',
  copyrightYear: 2026,
  skipToContentLabel: 'Skip to main content',
};

export const splashData = {
  logoText: 'Soham',
  loadingLabel: 'Loading portfolio',
  durationMs: 650,
};

export const navbarData = {
  links: [
    { id: 'about', label: 'About' },
    { id: 'capabilities', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'research', label: 'Research' },
    { id: 'contact', label: 'Contact' },
  ],
  openMenuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
  themeToggleLabel: {
    light: 'Switch to dark mode',
    dark: 'Switch to light mode',
  },
};

export const sideNavSections = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'overview', label: 'Quick facts' },
  { id: 'what-i-do', label: 'Focus areas' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'capabilities', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'why-work-with-me', label: 'Strengths' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const heroData = {
  kicker: 'MBA Business Analytics · B.Tech CSE (AI & ML)',
  name: 'Soham Mahata',
  headline: 'Bridging Business, Analytics & Technology.',
  rotatingRoles: [
    'MBA Business Analytics candidate',
    'Operations & Strategy enthusiast',
    'AI & ML engineering graduate',
  ],
  positioningLine:
    'MBA Business Analytics candidate with an AI engineering background, exploring business problem-solving, data-driven decision-making, operational efficiency and technology-driven solutions.',
  primaryCta: {
    label: 'Explore My Work',
    href: '#projects',
  },
  secondaryCta: {
    label: 'Download Resume',
    href: RESUME_URL,
    downloadName: 'Soham_Resume.pdf',
  },
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: siteMeta.linkedinUrl },
    { id: 'github', label: 'GitHub', href: siteMeta.githubUrl },
    { id: 'email', label: 'Email', href: `mailto:${siteMeta.email}` },
  ],
  portraitUrl: '/assets/aistudio/Gemini_Generated_Image__1__f0668828.png',
  portraitAlt: 'Portrait of Soham Mahata in a dark navy suit and burgundy tie',
  illustrationAlt:
    'Interactive celestial horizon scene displaying calculated solar elevation and azimuth, smooth day-night sky transitions, clouds, stars, and moon',
};

export const aboutData = {
  heading: 'About Me',
  subheading: 'Combining an engineering foundation in AI & ML with an MBA perspective on business and operations.',
  paragraphs: [
    'I hold a B.Tech in Computer Science & Engineering (AI & ML) from Techno India University (8.07 CGPA) and am currently pursuing my MBA at Lovely Professional University. Having started on the technical side—building machine learning pipelines, FastAPI services, and IoT sensing systems—I chose an MBA to understand how quantitative models translate into commercial decisions and operational execution.',
    'My core interests sit at the intersection of business analytics, operations management, project coordination, and practical technology. Whether evaluating corporate financial ratios, structuring macroeconomic scorecards, or running a live student merchandising campaign end to end, I enjoy turning ambiguous problems into structured, data-backed workflows.',
  ],
  focusAreas: [
    {
      id: 'analytics',
      title: 'Business Analytics',
      detail: 'Structuring messy datasets into decision-ready dashboards, weighted models, and financial comparisons.',
    },
    {
      id: 'operations',
      title: 'Operations & Project Management',
      detail: 'Designing repeatable processes, inventory logic, and cross-functional coordination under real timelines.',
    },
    {
      id: 'technology',
      title: 'Applied Technology & AI',
      detail: 'Collaborating fluently with engineering teams across Python, SQL, APIs, and machine learning systems.',
    },
  ],
};

export const currentlyStripData = {
  label: 'Current Focus',
  items: [
    'MBA candidate at Lovely Professional University (2026–2028)',
    'Building analytics, operations & technology case studies',
    'Open to Business Analytics, Operations & Management internships / entry-level roles',
  ],
};

export const impactMetrics = [
  {
    id: 'brandsell-sales',
    prefix: '₹',
    target: 22,
    suffix: 'K',
    decimals: 0,
    label: 'Marketing CA week-one sales',
  },
  {
    id: 'ml-paper',
    prefix: '',
    target: 1,
    suffix: '',
    decimals: 0,
    label: 'Springer Nature conference paper',
  },
  {
    id: 'book-chapter',
    prefix: '',
    target: 1,
    suffix: '',
    decimals: 0,
    label: 'Finance book chapter',
  },
  {
    id: 'btech-cgpa',
    prefix: '',
    target: 8.07,
    suffix: '',
    decimals: 2,
    label: 'B.Tech CGPA (CSE AI & ML)',
  },
];

export const quickFactsData = {
  heading: 'Candidate Snapshot',
  availabilityLabel: 'Availability',
  availabilityValue: 'Open to internships & early-career roles',
  targetRolesLabel: 'Target Domains',
  targetRolesValue: 'Business Analytics, Operations, Project Management & Tech Consulting',
  educationLabel: 'Current Program',
  educationValue: 'MBA (Business Analytics), Lovely Professional University (2026–Present)',
  actions: [
    { id: 'email', label: 'Email', href: `mailto:${siteMeta.email}` },
    { id: 'linkedin', label: 'LinkedIn', href: siteMeta.linkedinUrl },
    { id: 'github', label: 'GitHub', href: siteMeta.githubUrl },
    { id: 'resume', label: 'Resume', href: RESUME_URL },
  ],
};

// Live star map behind the page. Coordinates are auto-detected from device IP/GPS at runtime.
export const skyData = {
  enabled: true,
  label: 'Detecting location...',
  hint: 'Move cursor to explore constellations',
  viewAzimuth: 180,
  viewAltitude: 48,
};

export const studiedAtData = {
  label: 'Academic Institutions',
  items: [
    {
      id: 'lpu',
      name: 'Lovely Professional University',
      shortCode: 'LPU',
      logoUrl: '/assets/aistudio/lpu_0880f2c7.png',
    },
    {
      id: 'tiu',
      name: 'Techno India University',
      shortCode: 'TIU',
      logoUrl: '/assets/aistudio/tiu_ee77a7d5.jpg',
    },
  ],
};

export const whatIDoData = {
  heading: 'How I Approach Problems',
  subheading:
    'Connecting analytical rigor, operational structure, and software engineering fluency.',
  illustrationAlt:
    'Illustration representing workflow planning, decision modeling, and AI engineering',
  cards: [
    {
      id: 'data',
      iconKey: 'chart',
      title: 'Data to Commercial Decisions',
      description:
        'Structuring financial statements, macroeconomic indicators, and operational metrics into clear trade-offs and actionable narratives.',
    },
    {
      id: 'operations',
      iconKey: 'kanban',
      title: 'Operations & Process Clarity',
      description:
        'Breaking ambiguous team initiatives into defined milestones, inventory rules, and repeatable workflows.',
    },
    {
      id: 'ai-ml',
      iconKey: 'cpu',
      title: 'Engineering & AI Fluency',
      description:
        'Understanding model behavior, APIs, databases, and IoT sensing pipelines to bridge business objectives with technical delivery.',
    },
  ],
};

export const toolkitData = {
  heading: 'Interactive Technical Deck',
  subheading:
    'Hover or select any keycap to inspect how each technical and analytical tool supports my workflow.',
  soundToggleLabels: {
    mute: 'Mute clicks',
    unmute: 'Unmute clicks',
  },
  soundHint: 'Optional key click audio activates after your first click on the page.',
  inspectorPlaceholder: 'Hover or click a keycap to inspect its role.',
  themesLabel: 'Keycap finish:',
  themes: [
    { id: 'classic', label: 'Classic' },
    { id: 'violet', label: 'Violet' },
    { id: 'midnight', label: 'Midnight' },
  ],
  keys: [
    {
      id: 'python',
      label: 'Python',
      code: 'PY',
      role: 'Data modeling, computer vision, and backend APIs',
    },
    {
      id: 'java',
      label: 'Java',
      code: 'JV',
      role: 'Object-oriented systems and algorithmic problem solving',
    },
    {
      id: 'sql',
      label: 'SQL',
      code: 'DB',
      role: 'Relational querying, data extraction, and KPI reporting',
    },
    {
      id: 'excel',
      label: 'Excel',
      code: 'XL',
      role: 'Business modeling, pivot analysis, and executive scorecards',
    },
    {
      id: 'powerbi',
      label: 'Power BI',
      code: 'BI',
      role: 'Interactive dashboards and decision-ready reporting',
    },
    {
      id: 'numpy',
      label: 'NumPy',
      code: 'NP',
      role: 'Vectorized numerical computing and matrix pipelines',
    },
    {
      id: 'pandas',
      label: 'Pandas',
      code: 'PD',
      role: 'Cleaning, reshaping, and analyzing tabular datasets',
    },
    {
      id: 'sklearn',
      label: 'Scikit-learn',
      code: 'SK',
      role: 'Regression, classification, and model evaluation',
    },
    {
      id: 'fastapi',
      label: 'FastAPI',
      code: 'FA',
      role: 'High-speed REST endpoints and structured backend services',
    },
    {
      id: 'docker',
      label: 'Docker',
      code: 'DK',
      role: 'Reproducible containerized app and ML environments',
    },
    {
      id: 'aws',
      label: 'AWS',
      code: 'AW',
      role: 'Cloud compute, storage, and deployment fundamentals',
    },
    {
      id: 'git',
      label: 'Git',
      code: 'GT',
      role: 'Version control and collaborative engineering workflows',
    },
  ],
};

export const capabilitiesData = {
  heading: 'Skills & Capabilities',
  subheading: 'Organized across analytical, operational, technical, and business tool domains.',
  groups: [
    {
      id: 'business-analytics',
      title: 'Business & Analytics',
      items: [
        'Business Analytics',
        'Data Analysis',
        'Financial Ratio Analysis',
        'Market Research',
        'Statistical Reasoning',
        'Weighted Scoring Models',
      ],
    },
    {
      id: 'operations-management',
      title: 'Operations & Management',
      items: [
        'Operations Management',
        'Process & Workflow Design',
        'Inventory Planning Concepts',
        'Project Coordination',
        'Structured Problem Solving',
        'Cross-Functional Collaboration',
      ],
    },
    {
      id: 'technology',
      title: 'Technology',
      items: [
        'Python',
        'SQL',
        'Java',
        'Machine Learning & Deep Learning',
        'FastAPI',
        'AI & IoT Systems',
        'Git',
      ],
    },
    {
      id: 'business-tools',
      title: 'Business Tools',
      items: [
        'Microsoft Excel',
        'Power BI',
        'Pandas & NumPy',
        'Scikit-learn',
        'Docker',
        'AWS Fundamentals',
      ],
    },
  ],
  courseworkLabel: 'Relevant MBA & Engineering Coursework',
  coursework: [
    'Business Analytics',
    'Operations Management',
    'Corporate Finance',
    'Financial Reporting & Analysis',
    'Marketing Management',
    'Research Methodology',
    'Machine Learning & Computer Vision',
  ],
};

export const projectsData = {
  heading: 'Projects & Case Studies',
  subheading:
    'Academic, simulated, proposed, and applied coursework projects. Select any card to read the structured case study.',
  filters: ['All', 'AI & Technology', 'Analytics', 'Operations & HR', 'Finance & Marketing'],
  emptyStateLabel: 'No projects match this filter yet.',
  inspectLabel: 'View Case Study',
  closeModalLabel: 'Close',
  modalLabels: {
    overview: 'Project Overview',
    problem: 'Problem',
    objective: 'Objective',
    approach: 'Approach',
    tools: 'Tools & Technologies',
    outcomes: 'Key Findings / Outcomes',
    lessonsLearned: 'Lessons Learned',
    links: 'Project Links',
  },
  items: [
    {
      id: 'smart-agriculture-monitoring',
      title: 'Smart Agriculture Monitoring System',
      projectType: 'Academic Team Project',
      tag: 'AI, IoT & Field Analytics · IoT Agricultural Rover',
      category: 'AI & Technology',
      featured: true,
      summary:
        'Five-member academic engineering project developing an autonomous agricultural rover that combines soil nutrient sensing, vision-based plant disease and pest diagnostics, and automated LLM field reporting.',
      results: [
        'Integrated soil nutrient sensors to guide appropriate fertilizer application and support irrigation decisions.',
        'Combined Autoencoder + YOLO models for plant disease and pest detection with a pretrained Qwen LLM for structured field reports.',
      ],
      tech: ['Python', 'IoT Sensors', 'Raspberry Pi / Pico', 'Autoencoder', 'YOLO', 'Qwen LLM', 'GPS / Camera'],
      caseStudy: {
        overview:
          'Developed in a five-member engineering team as an end-to-end smart agriculture prototype pairing hardware telemetry, computer vision diagnostics, and natural-language reporting.',
        problem:
          'Field-level crop monitoring and fertilizer dosing often rely on manual inspection, leading to delayed disease detection and inconsistent nutrient application.',
        objective:
          'Design a mobile sensing and diagnostic workflow capable of capturing soil and visual plant data in the field and translating outputs into readable guidance.',
        approach:
          'Built on Raspberry Pi/Pico hardware with soil nutrient sensors, GPS, and camera modules. Processed crop imagery through an Autoencoder + YOLO pipeline for anomaly and pest detection, and connected a pretrained Qwen LLM to generate summarized field reports.',
        tools: ['Python', 'Raspberry Pi / Pico', 'Soil Nutrient Sensors', 'Autoencoder', 'YOLO', 'Qwen LLM', 'GPS & Camera'],
        outcomes:
          'Delivered a functional academic prototype integrating hardware sensing, vision-based diagnostics, and automated report generation within a five-person team.',
        lessonsLearned:
          'Coordinating hardware, ML inference, and user-facing reporting across five teammates reinforced modular interface design and clear task ownership.',
        links: [],
      },
    },
    {
      id: 'international-market-analysis',
      title: 'International Market Analysis for Business Expansion',
      projectType: 'Empirical Research · QTTM509',
      tag: 'Macroeconomic Benchmarking · 12 Countries (2021–2025)',
      category: 'Analytics',
      featured: false,
      summary:
        'Cross-country statistical expansion study evaluating 12 economies across 10 World Bank WDI indicators (2021–2025) using pooled OLS regression, index numbers, 2026–2028 forecasts, and weighted sensitivity analysis.',
      results: [
        'Pooled OLS multiple regression (N=56, 7 predictors) achieved R² = 0.6071 (F = 10.60, p = 5.67×10⁻⁸), confirming significant growth drivers in FDI (+0.6433, p=0.0012) and Gross Capital Formation (+0.1315, p=0.0174).',
        'Ranked India #1 in base attractiveness (55.27/100; 7.84% avg GDP growth, 2025 Real GDP Index 132.91) and Vietnam #1 under equal-weight sensitivity & 2026–2028 forecast (7.77% projected GDP growth).',
      ],
      tech: ['Microsoft Excel', 'World Bank API / WDI', 'Pooled OLS Regression', 'Index Numbers', 'Forecasting', 'Sensitivity Analysis'],
      caseStudy: {
        overview:
          'Quantitative international expansion research analyzing 60 country-year observations across 12 economies (India, Vietnam, Indonesia, Philippines, Bangladesh, USA, China, Australia, Japan, Canada, Germany, South Africa) over 2021–2025.',
        problem:
          'Single-year headline GDP growth masks post-pandemic volatility, inflation drag, capital formation depth, and sensitivity to market-entry scoring weights.',
        objective:
          'Build an empirical statistical framework combining hypothesis-tested regression, chain-linked & Laspeyres indices (2021=100), ensemble forecasting, and sensitivity-tested expansion scoring.',
        approach:
          'Extracted 10 World Bank WDI indicators, ran descriptive dispersion and Pearson correlations (α=0.05), estimated a 7-predictor pooled OLS model (N=56), constructed 2026–2028 ensemble GDP projections (linear trend, SMA-3, historical mean), and tested weighted vs. equal-weight country rankings.',
        tools: ['Microsoft Excel', 'World Bank Open Data API', 'OLS Multiple Regression', 'Laspeyres & Chain-Linked Indices', 'Ensemble Forecasting'],
        outcomes:
          'Confirmed FDI inflows and capital formation significantly lift GDP growth while initial log GDP per capita reflects convergence (−1.0459, p<0.001); identified India (#1 base score, 55.27), Vietnam (#1 sensitivity & 7.77% forecast), and Indonesia (lowest volatility, SD 0.64 pp) as top expansion candidates.',
        lessonsLearned:
          'Combining econometric significance testing with equal-weight sensitivity checks prevents arbitrary scorecard assumptions from distorting strategic market selection.',
        links: [
          {
            label: 'View Report (PDF)',
            href: '/assets/aistudio/Stats_CA2_e377baa6.pdf',
          },
        ],
      },
    },
    {
      id: 'hr-international-live-om',
      title: 'H.R. International — Operations Management Live Project',
      projectType: 'Live Factory Study · OPRM639',
      tag: 'Operations Research · Hand-Tool Export Manufacturing',
      category: 'Operations & HR',
      featured: false,
      summary:
        'On-site operations study at H.R. International, Jalandhar (est. 1950, ~1,500 employees, 200+ SKUs for EU & USA exports), diagnosing capacity utilization, forging setup losses, quality yield, and plant layout.',
      results: [
        'Identified 40 t/month (510 t/year) unutilized capacity vs. 390 t/month design output (89.1% annual utilization), with 28–33.25 t/month lost to rejection (2–2.5%) and rework (6–7%; FPY 90.5–92.0%).',
        'Quantified 5.7–12.8% forging line loss across 10–15 daily die changeovers (1–1.5 h each), mapped 450–1,400 m inter-departmental travel per load, and delivered 9 prioritized recommendations (R1–R9).',
      ],
      tech: ['Operations Management', 'Capacity & Yield Analysis', 'SMED / Lean Layout', 'SMA-3 Forecasting', 'Factor-Rating Location Model', 'Primary Field Interview'],
      caseStudy: {
        overview:
          'Live industrial operations research conducted at H.R. International (Basti Sheikh, Jalandhar) based on a primary Production Manager interview (27 Nov 2026) and shop-floor observation across its 16-stage make-to-order batch manufacturing process.',
        problem:
          'Despite ~100,000 pieces/day output across C45 and 31CrV3 steel hand tools (80% spanners), plant throughput averaged 350 t/month against 390 t/month design capacity while facing legacy process-layout travel and site space constraints.',
        objective:
          'Audit capacity gaps, setup downtime, first-pass quality losses, forecasting accuracy, and site-location trade-offs to provide prioritized corrective actions ahead of the March 2027 Focal Point second-plant expansion.',
        approach:
          'Mapped all 16 forging, machining, heat-treatment, electroplating, and export-packaging stages; reconciled output variance against FPY/rework rates and changeover logs; tested SMA-3 demand forecasting (MAD 7.85 t, MAPE 2.33%); and scored plant location factors (3.55/5, 71%).',
        tools: ['Capacity Utilization Audit', 'First-Pass Yield & Rework Reconciliation', 'SMA-3 Forecasting', 'Weighted Factor-Rating Matrix', 'Plant Layout Flow Analysis'],
        outcomes:
          'Demonstrated that rejection and rework alone explain 70–83% of the 40 t monthly capacity shortfall, exposed hourly ERP entry vs. quarterly management reporting lag, and delivered 9 sequenced recommendations (R1–R9) spanning SPC/poke-yoke controls, SMED quick-changeovers, and new-plant cellular layout.',
        lessonsLearned:
          'Directly tying defect-rework tonnage and changeover hours back to lost monthly shipments turns abstract lean concepts into an actionable expansion roadmap for plant leadership.',
        links: [
          {
            label: 'View Live Project Report (PDF)',
            href: '/assets/aistudio/HRInternationalOMLiveProjectReport_65e67e74.pdf',
          },
        ],
      },
    },
    {
      id: 'hr-workforce-management',
      title: 'HR & Workforce Management System',
      projectType: 'Proposed System Design',
      tag: 'Proposed · Workforce Planning & Analytics Architecture',
      category: 'Operations & HR',
      featured: false,
      summary:
        'Proposed system architecture and analytics specification for shift scheduling, attendance tracking, skill-matrix matching, and operational workforce reporting.',
      results: [
        'Proposed end-to-end data model covering employee roles, shift rosters, attendance logs, and capacity utilization.',
        'Designed executive dashboard wireframes and API structure to connect HR records with operational planning.',
      ],
      tech: ['SQL Schema Design', 'FastAPI', 'Power BI', 'Process Mapping', 'Workforce Analytics'],
      caseStudy: {
        overview:
          'A proposed system design project outlining how early-stage or mid-sized operations teams can centralize shift planning, attendance data, and capacity visibility.',
        problem:
          'Fragmented spreadsheets for shift rosters, leave tracking, and skill availability create scheduling conflicts and obscure true team capacity.',
        objective:
          'Specify a clean relational database schema, lightweight API workflow, and management reporting layer for structured workforce visibility.',
        approach:
          'Mapped core HR-to-operations workflows, defined normalized SQL tables for employees, skills, shifts, and attendance events, outlined FastAPI service endpoints, and designed management KPI views in Power BI.',
        tools: ['SQL Schema Design', 'FastAPI Architecture', 'Power BI', 'Workflow Modeling'],
        outcomes:
          'Completed a structured system proposal and data model blueprint ready for implementation (proposed architecture; not deployed in a live organization).',
        lessonsLearned:
          'Aligning HR data fields directly with operational shift requirements early prevents reporting gaps between people teams and floor managers.',
        links: [],
      },
    },
    {
      id: 'brandsell',
      title: 'BrandSell — Live Merchandising Campaign',
      projectType: 'Applied Coursework · Marketing CA',
      tag: 'Marketing Execution · Commercial Launch',
      category: 'Finance & Marketing',
      featured: false,
      summary:
        'MBA Marketing Continuous Assessment (CA) project launching and selling anime merchandise from scratch to real buyers.',
      results: [
        'Executed merchandising, pricing, promotion, and fulfillment end to end.',
        'Generated ₹22K in revenue within the first week from real customer purchases.',
      ],
      tech: ['Campaign Strategy', 'Merchandising', 'Pricing', 'Customer Acquisition'],
      caseStudy: {
        overview:
          'Applied MBA Marketing Continuous Assessment project centered on building a real micro-brand merchandising campaign and closing live sales within a tight academic window.',
        problem:
          'Turning an academic marketing assignment into real customer demand from zero brand awareness within a one-week launch window.',
        objective:
          'Select high-appeal merchandise, set accessible pricing, reach target buyers directly, and fulfill real orders.',
        approach:
          'Curated anime merchandise tailored to student buyers, structured bundle pricing, ran direct campus and community outreach, and managed order fulfillment end to end.',
        tools: ['Merchandising', 'Pricing Strategy', 'Direct Outreach', 'Order Tracking'],
        outcomes:
          'Generated ₹22K in verified week-one sales to real buyers during the coursework campaign.',
        lessonsLearned:
          'Fast feedback loops with actual customers immediately reveal which product designs and price points convert versus what only sounds appealing on paper.',
        links: [],
      },
    },
    {
      id: 'dividend-decisions-capital-goods',
      title: 'Dividend Policy & Valuation: ABB India vs Peers',
      projectType: 'Corporate Finance Study · FINM551 (IJABF Submission)',
      tag: 'Capital Allocation · ABB India, Siemens & Hitachi Energy',
      category: 'Finance & Marketing',
      featured: false,
      summary:
        'Five-period empirical study of dividend policy, free cash flow affordability, and valuation across ABB India Limited, Siemens Limited, and Hitachi Energy India Limited; submitted to IJABF.',
      results: [
        'Tracked ABB India shifting to a fixed 50.0% payout ratio (2023–2025; DPS ₹39.36), consuming 85% of free cash flow while holding ₹5,834.87 cr in zero-debt cash (43% of assets) with 75.00% parent ownership.',
        'Showed ROE exceeded CAPM ke across all three firms (ABB 21.3% vs 12.57% ke), delivering ₹18.9–₹59.0 market value added per ₹1 retained under Walter, Gordon, and retained-earnings tests.',
      ],
      tech: ['Corporate Finance', 'CAPM & NSE Beta', 'Walter & Gordon Models', 'Lintner Smoothing', 'FCF Affordability', 'Annual Reports'],
      caseStudy: {
        overview:
          'Corporate Finance empirical paper examining why ABB India distributes 50% of earnings despite earning ROE above its cost of equity, benchmarked against Siemens Ltd and Hitachi Energy India across five reporting periods (through 2025/Mar-26).',
        problem:
          'Classical finance theory implies high-ROE firms should retain earnings to compound value, yet capital-goods peers follow sharply divergent payout policies.',
        objective:
          'Test Lintner dividend smoothing, free-cash-flow coverage, Walter/Gordon theoretical pricing, and retained-earnings market value creation using Indian market benchmarks (10-yr G-sec 7.315%, Damodaran India ERP 7.08%).',
        approach:
          'Estimated 5-year weekly NSE equity betas against Nifty 50 (ABB 0.996, Siemens 1.030, Hitachi 0.596), evaluated CAPM cost of equity vs ROE spreads, tested FCF affordability after capex, and compared market prices against Walter/Gordon intrinsic valuations.',
        tools: ['CAPM Cost of Equity', 'Walter & Gordon Dividend Models', 'Lintner Policy Analysis', 'NSE / Screener / Annual Reports', 'MS Excel Modeling'],
        outcomes:
          'Concluded ABB’s 50% payout reflects cash reserves (₹5,834.87 cr) and 75% promoter ownership (ABB Zurich) rather than exhausted growth, while Siemens follows classic Lintner smoothing (16–26%) and Hitachi retains 96.4% for capex post-QIP. Manuscript submitted to IJABF (#727).',
        lessonsLearned:
          'Evaluating payout ratios alongside ownership structure, capex intensity, and free cash flow prevents misreading corporate dividend policy through textbook models alone.',
        links: [
          {
            label: 'View Research Paper (PDF)',
            href: '/assets/aistudio/CF-II_Report__2__13f40467.pdf',
          },
          {
            label: 'Watch Presentation',
            href: 'https://youtu.be/WYUNwvVGxOA?si=D3l-w1MY6KXZNBOn',
          },
        ],
      },
    },
    {
      id: 'lyka-coral-analysis',
      title: 'Lyka Labs vs Coral Laboratories',
      projectType: 'Individual Financial Study · ACCM506',
      tag: 'Financial Reporting · Comparative Ratio Analysis (FY24–FY26)',
      category: 'Finance & Marketing',
      featured: false,
      summary:
        'Individual three-year comparative financial analysis of Lyka Labs Limited against sector peer Coral Laboratories Limited across liquidity, profitability, and solvency (FY24–FY26).',
      results: [
        'Liquidity & Solvency divergence: Coral maintained Current 6.48, Quick 5.73, Debt/Equity 0.02, and ~137× interest coverage in FY26, while Lyka fell to Current 1.13, Quick 0.88 (<1:1), Cash 0.02, and −8.98× interest cover.',
        'Profitability turnaround & distortion: Lyka shifted from +5.88% net margin (FY25) to −26.71% and −37.11% ROE (FY26, Operating ratio 101.99%) partly due to a ₹23.01 crore exceptional item, vs. Coral’s 19.07% FY26 net margin.',
      ],
      tech: ['Ratio Analysis', 'Liquidity & Solvency', 'Annual Reports', 'Tijori Finance', 'Excel Modeling'],
      caseStudy: {
        overview:
          'Individual Financial Reporting, Statements & Analysis Continuous Assessment evaluating assigned company Lyka Labs Limited against competitor Coral Laboratories Limited over FY24–FY26.',
        problem:
          'Headline revenue changes conceal sharp differences in working-capital buffer, leverage strain, and non-recurring exceptional items.',
        objective:
          'Benchmark liquidity, operating efficiency, profitability, and debt-servicing resilience across FY24–FY26 and formulate concrete turnaround actions for Lyka Labs.',
        approach:
          'Computed nine standardized ratios across Liquidity (Current, Quick, Cash), Profitability (Operating Ratio, Net Profit Margin, ROE), and Solvency (Debt-Equity, Interest Coverage, Proprietary Ratio), isolating Lyka’s ₹23.01 cr exceptional loss and Coral’s ₹101.87 cr cash/investment cushion.',
        tools: ['Financial Ratio Analysis', 'Microsoft Excel', 'Annual Reports', 'Tijori Finance'],
        outcomes:
          'Demonstrated Coral Laboratories’ superior balance-sheet strength (0.87 proprietary ratio, near-zero debt) even through a 25.3% FY26 sales decline, while prescribing receivable collection, inventory/debt restructuring, and cost controls to restore Lyka’s EBIT coverage above 3×.',
        lessonsLearned:
          'Cross-checking quick/cash ratios alongside exceptional-item disclosures reveals acute short-term liquidity and interest-coverage risk before it appears in equity book values.',
        links: [
          {
            label: 'View Report (PDF)',
            href: '/assets/aistudio/CA2LykaLabs_vs_coral_e8ff3ef4.pdf',
          },
        ],
      },
    },
  ],
};

export const researchData = {
  heading: 'Research & Publications',
  subheading: 'Peer-reviewed conference research, submitted manuscripts, and empirical academic studies.',
  items: [
    {
      id: 'cardamom-nir-paper',
      type: 'Conference Research Paper · Springer Nature',
      year: 'Published Conference Proceeding',
      title:
        'Regression Based Prediction of 1,8-Cineole Concentration in Large Indian Cardamom Using Near Infrared Spectroscopy',
      description:
        'Applied machine learning regression modeling to Near Infrared (NIR) spectroscopy data to predict 1,8-cineole concentration in large Indian cardamom.',
      doi: '10.1007/978-3-032-14772-1_21',
      referenceLabel: '',
      linkLabel: 'View Paper (DOI)',
      linkUrl: 'https://doi.org/10.1007/978-3-032-14772-1_21',
      secondaryLinkLabel: '',
      secondaryLinkUrl: '',
    },
    {
      id: 'dividend-decisions-ijabf',
      type: 'Journal Manuscript · Corporate Finance',
      year: 'Submitted to IJABF (2026)',
      title:
        'Dividend Decisions in Indian Capital-Goods Firms: Evidence from ABB India Limited with Benchmarks from Siemens Limited and Hitachi Energy India Limited',
      description:
        'Evaluates five-period payout shifts, free cash flow coverage, CAPM vs. ROE spreads, Walter/Gordon valuations, and foreign promoter influence across India’s leading electrical capital-goods firms.',
      doi: '',
      referenceLabel: 'IJABF Submission #727',
      linkLabel: 'Read Paper (PDF)',
      linkUrl: '/assets/aistudio/CF-II_Report__2__13f40467.pdf',
      secondaryLinkLabel: 'Presentation',
      secondaryLinkUrl: 'https://youtu.be/WYUNwvVGxOA?si=D3l-w1MY6KXZNBOn',
    },
    {
      id: 'international-market-expansion-paper',
      type: 'Empirical Research Study · Statistics (QTTM509)',
      year: 'Academic Research (2026)',
      title:
        'International Market Analysis for Business Expansion: A Cross-Country Study of GDP Growth, Macroeconomic Indicators and Statistical Relationships (2021–2025)',
      description:
        'Analyzes 12 economies across 10 World Bank WDI variables using pooled OLS regression (R² = 0.6071, N = 56), chain-linked & Laspeyres indices, 2026–2028 forecasts, and weighted attractiveness sensitivity modeling.',
      doi: '',
      referenceLabel: 'World Bank WDI · N = 56 OLS Study',
      linkLabel: 'Read Report (PDF)',
      linkUrl: '/assets/aistudio/Stats_CA2_e377baa6.pdf',
      secondaryLinkLabel: '',
      secondaryLinkUrl: '',
    },
    {
      id: 'mrf-book-chapter',
      type: 'Book Chapter · Corporate Finance',
      year: 'Academic Publication',
      title: 'Sources of Finance and Capital Structure of MRF Limited',
      description:
        'Examines long-term financing sources, capital structure mix, and balance-sheet strategy for MRF Limited.',
      doi: '',
      referenceLabel: 'Book chapter',
      linkLabel: '',
      linkUrl: '',
      secondaryLinkLabel: '',
      secondaryLinkUrl: '',
    },
  ],
};

export const journeyData = {
  heading: 'Education & Experience',
  subheading: 'Academic degrees and entrepreneurial initiative in a compact timeline.',
  illustrationAlt:
    'Illustration representing academic progression and business execution',
  items: [
    {
      id: 'lpu-mba',
      type: 'Education · Postgraduate',
      period: '2026 – Present',
      role: 'MBA (General) — Business Analytics Specialization',
      organization: 'Lovely Professional University, Punjab',
      shortCode: 'LPU',
      logoUrl: '/assets/aistudio/lpu_0880f2c7.png',
      detail:
        'Focus across Business Analytics, Corporate Finance, Financial Reporting & Analysis, Marketing Management, Operations Management, and Research Methodology.',
    },
    {
      id: 'nexiverse-founder',
      type: 'Entrepreneurial Initiative',
      period: '2026',
      role: 'Founder',
      organization: 'NexiVerse',
      shortCode: 'NV',
      detail:
        'Founded a student-run fandom brand selling keychains, posters, and anime action figures, managing sourcing, pricing, and customer fulfillment.',
    },
    {
      id: 'tiu-btech',
      type: 'Education · Undergraduate',
      period: '2022 – 2026',
      role: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
      organization: 'Techno India University',
      shortCode: 'TIU',
      logoUrl: '/assets/aistudio/tiu_ee77a7d5.jpg',
      detail:
        'Graduated with an 8.07 CGPA, building foundations in machine learning, deep learning, computer vision, and AI/IoT systems.',
    },
    {
      id: 'jkk-hs',
      type: 'Education · Higher Secondary',
      period: '2019 – 2021',
      role: 'Higher Secondary Education (82.2%)',
      organization: 'Jhargram Kumud Kumari Institution',
      shortCode: 'HS',
      detail:
        'Completed Higher Secondary Education with 82.2% academic score.',
    },
  ],
};

export const achievementsData = {
  heading: 'Recognition',
  subheading: 'Collaborative peer feedback during MBA coursework.',
  items: [
    {
      id: 'obhr-peer-rating',
      category: 'Teamwork · OBHR',
      title: 'Rated 10/10 by teammates',
      description:
        'Awarded top peer evaluation score by teammates on an Organizational Behavior & Human Resources (OBHR) group assignment.',
      linkLabel: '',
      linkUrl: '',
    },
  ],
};

export const certificationsData = {
  heading: 'Certifications',
  subheading: 'Completed training and verified technical credentials.',
  items: [
    {
      id: 'ms-linkedin-project-management',
      title: 'Career Essentials in Project Management by Microsoft and LinkedIn',
      issuer: 'Microsoft & LinkedIn Learning',
      year: 'Dec 2026',
      link: 'https://www.linkedin.com/learning/certificates/51c3607443f66ada9ec2072a90b2cbc9e2eac9b3e4a9406935d9f59730f9a23f?trk=share_certificate',
    },
    {
      id: 'advanced-tableau-desktop',
      title: 'Advanced Tableau Desktop',
      issuer: 'LinkedIn Learning · Maven Analytics',
      year: 'Nov 2026',
      link: 'https://www.linkedin.com/learning/certificates/c446cbcae8107e8470f0d3881c620950e9c33621f32335da35185960cf6dc6d9?trk=share_certificate',
    },
    {
      id: 'ms-linkedin-data-analysis',
      title: 'Career Essentials in Data Analysis by Microsoft and LinkedIn',
      issuer: 'Microsoft & LinkedIn Learning',
      year: 'Nov 2026',
      link: 'https://www.linkedin.com/learning/certificates/2f4c2dd572a89c78a51a94ab71501976a244887c398bfc13cd520e0b47d317d8?trk=share_certificate',
    },
    {
      id: 'aws-academy-ml-foundations',
      title: 'AWS Academy Graduate - Machine Learning Foundations',
      issuer: 'AWS Academy',
      year: '',
      link: 'https://www.credly.com/earner/earned/badge/6ff12bb8-6f18-4e35-95d6-eba4ebdcc023',
    },
    {
      id: 'aws-academy-cloud-foundations',
      title: 'AWS Academy Graduate - Cloud Foundations',
      issuer: 'AWS Academy',
      year: '',
      link: 'https://www.credly.com/earner/earned/badge/d7357461-a4ca-41f2-aaaf-44f29b7528db',
    },
  ],
};

export const recommendationsData = {
  heading: 'Recommendations',
  subheading: 'Perspectives from teammates, mentors, and collaborators.',
  prevLabel: 'Previous quote',
  nextLabel: 'Next quote',
  items: [],
};

export const whyWorkWithMeData = {
  heading: 'Why Work With Me',
  subheading:
    'Prepared for analytics, operations, and cross-functional management teams.',
  points: [
    {
      id: 'data-driven',
      index: '01.',
      title: 'Structured & Analytical',
      description:
        'Frames business questions around clean data, transparent weighting, financial ratios, and verifiable trade-offs rather than guesswork.',
    },
    {
      id: 'real-brand',
      index: '02.',
      title: 'Execution Ownership',
      description:
        'Managed product curation, pricing, customer acquisition, and fulfillment end to end through NexiVerse and the BrandSell campaign.',
    },
    {
      id: 'tech-fluent',
      index: '03.',
      title: 'Bilingual in Business & Tech',
      description:
        'Backed by a B.Tech in CSE (AI & ML), enabling smooth collaboration with engineering, data science, and product teams.',
    },
  ],
};

export const resumeData = {
  heading: 'Resume',
  title: 'Soham Mahata — Curriculum Vitae',
  description:
    'Concise overview of my MBA Business Analytics coursework, B.Tech AI & ML foundation, publications, and project case studies.',
  viewLabel: 'View Resume',
  downloadLabel: 'Download PDF',
  fileName: 'Soham_Resume.pdf',
  url: RESUME_URL,
};

export const contactData = {
  headingPrefix: 'Get in Touch',
  headingEmoji: '',
  subheading:
    'Open to Business Analytics, Operations, Project Management, and technology-oriented early-career roles. Connect directly via email, LinkedIn, or GitHub.',
  email: siteMeta.email,
  copyButtonLabel: 'Copy Email',
  copiedButtonLabel: 'Copied!',
  resumeButtonLabel: 'Download Resume',
  resumeUrl: RESUME_URL,
  resumeFileName: 'Soham_Resume.pdf',
  responseTimeNote: 'Typically responds within 1–2 days',
  illustrationAlt: 'Illustration of an envelope representing direct recruiter and collaborator outreach',
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: siteMeta.linkedinUrl },
    { id: 'github', label: 'GitHub', href: siteMeta.githubUrl },
    { id: 'email', label: 'Email', href: `mailto:${siteMeta.email}` },
  ],
};

export const footerData = {
  copyrightPrefix: '©',
  ownerName: siteMeta.ownerName,
  tagline: 'MBA Business Analytics · B.Tech CSE (AI & ML)',
};
