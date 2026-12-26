// All site content lives here so it can be updated without touching components.

export const profile = {
  name: "Avishkar Gaikwad",
  firstName: "Avishkar",
  title: "Data Analyst II",
  company: "Honeywell Technologies",
  location: "Atlanta, GA",
  headline: "Analytics, AI Programs and Go-to-Market",
  tagline:
    "I turn sales and market data into tools, AI workflows and programs that sales teams use.",
  email: "avishkargaikwad0123@gmail.com",
  linkedin: "https://www.linkedin.com/in/avishkar-gaikwad-/",
  github: "https://github.com/awigaikwad02",
  resume: "/Avishkar_Gaikwad_Resume.pdf", // served from public/
  calendly: "https://calendly.com/gaikwad-avi/introductory-call",
};

export const about = {
  // Shown large, lighting up word by word on scroll.
  statement:
    "I work where data, AI and sales strategy meet. I lead analytics and automation programs from requirements through testing, training and rollout, and I build the data tools behind them.",
  paragraphs: [
    "At Honeywell Technologies, I lead a global lead-sharing program, build dashboards for leadership and create AI workflows that help teams find and prioritize opportunities. Before that, I worked with KPMG India and Thermo Fisher Scientific.",
  ],
  highlights: [
    { label: "Years of experience", value: "3+" },
    { label: "Based in", value: "Atlanta" },
  ],
};

// The two complementary disciplines the profile is built around.
export const disciplines = [
  {
    id: "tech",
    eyebrow: "Build",
    title: "Technical Expertise",
    text: "Enterprise data platforms, analytics engineering and AI that turn complex data into intelligence.",
    groups: [
      {
        title: "Data Engineering & Analytics",
        items: [
          "SQL, Snowflake, SQL Server & enterprise data warehouses",
          "Python, pandas, NumPy & scikit-learn",
          "ETL/ELT workflows & data transformation",
          "Data modeling, metric standardization & quality validation",
          "Power BI (advanced DAX, Power Query) & Tableau",
          "Salesforce CRM, SOQL & commercial data integration",
        ],
      },
      {
        title: "AI & Automation",
        items: [
          "Agentic AI workflows for web research and lead enrichment",
          "Prompt design and LLM applications",
          "AI workflow orchestration",
          "AI training and adoption for sales teams",
        ],
      },
      {
        title: "Program Delivery",
        items: [
          "Requirements and process design",
          "User testing and rollout planning",
          "Stakeholder updates across regions",
          "Training for sellers and partners",
        ],
      },
    ],
  },
  {
    id: "gtm",
    eyebrow: "Grow",
    title: "Go-to-Market Strategy",
    text: "Using those systems to sharpen GTM planning, partner ecosystems and revenue performance in enterprise B2B.",
    groups: [
      {
        title: "GTM Planning & Market Intelligence",
        items: [
          "Market & vertical intelligence",
          "Opportunity identification & prioritization",
          "Account, project & capital project intelligence",
          "Competitive research & data-driven sales planning",
        ],
      },
      {
        title: "Channel Partners & Enablement",
        items: [
          "B2B channel ecosystems & partner-led GTM",
          "Lead qualification & opportunity distribution",
          "Sales enablement through commercial intelligence",
        ],
      },
      {
        title: "Revenue Intelligence",
        items: [
          "Pipeline visibility, forecasting & commercial KPIs",
          "AOP variance, revenue & growth analytics",
          "Margin, pricing & cost optimization",
        ],
      },
    ],
  },
];

// `value` is animated from 0; prefix/suffix are rendered around it.
export const impact = [
  { value: 100, prefix: "$", suffix: "M+", label: "Commercial pipeline", detail: "Made visible to executives through Power BI.", size: "wide" },
  { value: 10000, suffix: "+", label: "Construction projects", detail: "Analyzed to prioritize high-value opportunities.", size: "wide" },
  { value: 12, label: "Market verticals", detail: "Metrics & definitions standardized." },
  { value: 15, suffix: "%", label: "Profitability improvement", detail: "Contributed through margin and pricing analysis." },
  { value: 60, suffix: "%", label: "Faster preprocessing", detail: "Across 1M+ sales records." },
];

export const experience = [
  {
    id: "honeywell",
    company: "Honeywell Technologies",
    short: "Honeywell",
    role: "Data Analyst II",
    period: "Jan 2025 - Present",
    location: "Atlanta, GA",
    summary:
      "Commercial analytics, GTM intelligence, partner enablement and technical automation.",
    points: [
      "Lead a global Salesforce lead-sharing program, live in North America with a Europe pilot under way, covering routing rules, testing, training and IT delivery.",
      "Develop AI-powered workflows that automate information discovery and lead enrichment.",
      "Help train the sales team to use Microsoft 365 Copilot in daily work.",
      "Lead project intelligence analytics across 10,000+ active construction projects to surface high-priority commercial opportunities.",
      "Build executive-facing Power BI dashboards with visibility into a commercial pipeline exceeding $100M.",
      "Standardize metrics and reporting definitions across 12 market verticals.",
    ],
    tags: ["GTM Intelligence", "Salesforce", "Power BI", "Snowflake", "AI Agents"],
  },
  {
    id: "thermo",
    company: "Thermo Fisher Scientific",
    short: "Thermo Fisher",
    role: "Data Analyst - Capstone",
    period: "Sep 2024 - Dec 2024",
    location: "Boston, MA",
    summary:
      "Customer analytics, product affinity, predictive modeling and commercial decision support.",
    points: [
      "Identified 12 complementary product pairings to inform cross-selling strategy.",
      "Built models identifying customers with a high likelihood of purchasing within 30 days.",
      "Processed 1M+ sales records and reduced preprocessing time by 60%.",
      "Developed Tableau dashboards to support business decisions.",
    ],
    tags: ["Python", "Alteryx", "Tableau", "Predictive Modeling"],
  },
  {
    id: "honeywell-intern",
    company: "Honeywell Technologies",
    short: "Honeywell Intern",
    role: "Analytics Intern",
    period: "May 2024 - Aug 2024",
    location: "Atlanta, GA",
    summary:
      "Commercial profitability, financial analytics and reporting solutions.",
    points: [
      "Analyzed product margins and pricing inefficiencies, contributing to a 15% improvement in product profitability.",
      "Identified cost optimization opportunities through enterprise data analysis.",
      "Developed reporting assets to support business teams and leadership.",
    ],
    tags: ["Alteryx", "Salesforce", "EDW", "Pricing"],
  },
  {
    id: "kpmg",
    company: "KPMG India",
    short: "KPMG",
    role: "Analyst - Advisory",
    period: "Jun 2022 - Jul 2023",
    location: "India",
    summary:
      "Strategic consulting engagements across consumer, retail, healthcare and real estate.",
    points: [
      "Conducted market research and competitive analysis to support strategic recommendations.",
      "Contributed to healthcare pricing strategy and performance analysis.",
      "Supported financial due diligence for real estate transactions.",
      "Developed business insights and recommendations for senior stakeholders.",
    ],
    tags: ["Strategy", "Market Research", "Due Diligence"],
  },
];

// `icon` keys are resolved in Skills.jsx.
export const skillCategories = [
  {
    id: "data",
    name: "Data",
    skills: [
      { name: "SQL", icon: "sql", detail: "T-SQL, CTEs, window functions" },
      { name: "Snowflake", icon: "snowflake", detail: "Enterprise analytical datasets" },
      { name: "ETL / ELT", icon: "etl", detail: "Pipelines & validation" },
      { name: "Salesforce", icon: "salesforce", detail: "CRM data & SOQL" },
    ],
  },
  {
    id: "bi",
    name: "BI",
    skills: [
      { name: "Power BI", icon: "powerbi", detail: "DAX, Power Query, RLS" },
      { name: "Tableau", icon: "tableau", detail: "Interactive dashboards" },
      { name: "Excel", icon: "excel", detail: "VBA & Power Query" },
    ],
  },
  {
    id: "ml",
    name: "Code & ML",
    skills: [
      { name: "Python", icon: "python", detail: "pandas, NumPy, scikit-learn" },
    ],
  },
  {
    id: "ai",
    name: "AI",
    skills: [
      { name: "OpenAI API", icon: "openai", detail: "LLM applications" },
      { name: "AI Agents", icon: "agent", detail: "Agentic workflows" },
    ],
  },
  {
    id: "gtm",
    name: "GTM",
    skills: [
      { name: "Pipeline Analytics", icon: "predict", detail: "Forecasts & KPIs" },
    ],
  },
  {
    id: "tools",
    name: "Platforms",
    skills: [
      { name: "Jira", icon: "jira", detail: "Agile delivery" },
    ],
  },
];

export const focus = ["AI Project Manager", "GTM Analyst", "Senior Data Analyst"];

export const education = [
  {
    school: "Northeastern University",
    degree: "M.S. Business Analytics",
    period: "December 2024",
    location: "Boston, MA",
  },
  {
    school: "Sydenham College of Commerce & Economics",
    degree: "Bachelor of Management Studies",
    period: "April 2022",
    location: "Mumbai, India",
  },
];

// Featured portfolio projects. Live demos are served from public/projects/<slug>/.
export const projects = [
  {
    id: "rack-report",
    name: "The Rack Report",
    eyebrow: "Data Center Intelligence",
    tagline: "The U.S. data center buildout, tracked in one place.",
    description:
      "A news and project intelligence site for U.S. data centers. A rule-based pipeline turns public news into a searchable newsroom, a map of curated and detected projects, and a company tracker, covering new campuses, construction, power deals, land buys and local votes.",
    features: [
      "Newsroom of headlines from 500+ outlets, filterable by company, state and topic",
      "Rack Radar: a map of 450+ curated and detected data center projects",
      "Directory of 80+ operators with their projects and recent stories",
      "Weekly KPIs: headlines, projects tracked, active states and MW mentioned",
      "Ten-module learning track on power, cooling and GPU infrastructure",
    ],
    tech: ["News data pipeline", "Rule-based tagging", "Project detection", "Interactive mapping", "Data visualization", "GitHub Pages"],
    badge: "Live product",
    demo: "https://therackreport.org/",
    github: null,
    image: "rackreport",
  },
  {
    id: "buildsignal",
    name: "BuildSignal",
    eyebrow: "Construction Intelligence",
    tagline: "Turning public building permits into commercial insight.",
    description:
      "An interactive construction intelligence dashboard built on 300 real building permits from Chicago and NYC open data. A Python pipeline normalizes the raw records, and a documented scoring model ranks each permit by its potential relevance to building-system suppliers.",
    features: [
      "Executive dashboard with KPIs, area, category and score-distribution charts",
      "Searchable, sortable permit explorer with filters and CSV export",
      "Rule-based opportunity score (0-100) with a per-factor explanation",
      "Company directory taken from permit records; personal names withheld",
      "Bookmarked watchlist, deep links and a dark/light theme",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Python", "Socrata Open Data"],
    badge: "Real public data",
    demo: "/projects/buildsignal/",
    github: null, // set to "https://github.com/awigaikwad02/buildsignal" once the repo is public
    image: "buildsignal",
  },
  {
    id: "notecraft-ai",
    name: "NoteCraft",
    eyebrow: "Study Notes",
    tagline: "Turn complex study material into notes you'll actually understand.",
    description:
      "A learning app that organizes PDFs and photos of printed pages into structured notes, flashcards and quizzes. PDF.js and Tesseract OCR run entirely in the browser with no API or backend, and the sample files open prepared demo notes instantly.",
    features: [
      "PDF text extraction and on-device OCR for JPG/PNG pages",
      "Source-based organizer: headings, key terms, definitions and passages with page references",
      "Notes reader with three note styles, reading progress and a chapter sidebar",
      "3D flip flashcards (Known / Needs review) and scored quizzes",
      "Formatted PDF and Markdown export",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "PDF.js", "Tesseract.js", "jsPDF"],
    badge: "Runs in your browser",
    demo: "/projects/notecraft-ai/",
    github: null, // set to "https://github.com/awigaikwad02/notecraft-ai" once the repo is public
    image: "notecraft",
  },
];
