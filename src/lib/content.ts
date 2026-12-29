// Site content. Founder facts were checked against the founders' LinkedIn profiles (December 2026).
// Client and employer names are intentionally withheld.

export const contacts = [
  {
    name: "John Picou",
    linkedin: "https://www.linkedin.com/in/johnpicou/",
    role: "Co-founder, BI, data, and AI",
    phone: "949-309-1826",
    phoneHref: "tel:9493091826",
    email: "John.Picou@gloconsolutions.com",
  },
  {
    name: "Michael Stewart",
    linkedin: "https://www.linkedin.com/in/michaelstewart2/",
    role: "Co-founder, cybersecurity and risk",
    phone: "314-514-5133",
    phoneHref: "tel:3145145133",
    email: "Michael.stewart@gloconsolutions.com",
  },
];

export const capabilities = [
  {
    slug: "business-intelligence",
    example: "For example: a monthly executive dashboard that joins lodging, visitor, web, and sales data, with a written summary at the top of every page.",
    title: "Business intelligence and analytics",
    summary:
      "Executive and civic dashboards, KPI frameworks, predictive analytics, and partner ROI reporting that leadership can act on.",
    deliverables: [
      "Executive dashboards built around one question per view",
      "KPI frameworks and scorecards",
      "Predictive analytics and forecasting",
      "Partner and program ROI reporting",
      "Board-ready reports, decks, and weekly briefings",
    ],
  },
  {
    slug: "data-architecture",
    example: "For example: a data catalog and metric dictionary, plus automated pipelines with a quality gate that stops a missing value before it reaches the board deck.",
    title: "Data architecture and governance",
    summary:
      "Pipelines, data quality remediation, and platform migration on Azure, AWS, Microsoft Fabric, and Snowflake, governed before deployment.",
    deliverables: [
      "Data pipeline design and automated ingestion",
      "Quality gates that stop zero and missing values before they publish",
      "Platform migration and consolidation",
      "Data governance, access, and documentation",
      "Secure credential handling for unattended jobs",
    ],
  },
  {
    slug: "ai-enablement",
    example: "For example: an AI readiness assessment that scores every department, then an organization-wide AI rollout with guardrails and a weekly training bootcamp.",
    title: "AI strategy and enablement",
    summary:
      "AI readiness assessments, AI content and reporting platforms, and clear policy for how AI is used, recorded, and consented to.",
    deliverables: [
      "AI readiness assessments and roadmaps",
      "AI agents built on the dashboards and tools you already use",
      "Conversational assistants and process automation",
      "Deterministic automation where accuracy matters",
      "AI policy, guardrails, and staff training",
    ],
  },
  {
    slug: "agents-apps",
    example: "For example: a personal executive assistant that briefs you each morning, or a selection engine that recommends an option only at 95% confidence.",
    title: "Custom agents and applications",
    summary:
      "AI agents and purpose-built apps that run your processes, workflows, and selections end to end, with statistical methods and proven algorithms behind every decision.",
    deliverables: [
      "Personal executive assistants that triage, draft, schedule, and brief",
      "Process and workflow agents with human approval where it matters",
      "Decision and selection engines scored with proven statistical methods",
      "Data catalog, governance, and quality agents",
      "Customer-facing apps for intake, case tracking, and guided services",
    ],
  },
  {
    slug: "cybersecurity",
    example: "For example: a risk assessment that rates the top six risks before and after new controls, plus a vendor risk program that tiers every supplier.",
    title: "Cybersecurity and risk",
    summary:
      "IT security leadership, governance, risk, and compliance programs, and third-party risk management.",
    deliverables: [
      "Security risk assessments and audits",
      "Security policy development",
      "Threat detection and incident response planning",
      "Compliance programs and audit readiness",
      "Third-party and vendor risk management",
    ],
  },
  {
    slug: "it-strategy",
    example: "For example: a multi-location technology unification delivered 40% under budget, and more than 100 applications released to production.",
    title: "IT strategy and delivery",
    summary:
      "Technology unification, release management, vendor and procurement management, and Microsoft 365 environments.",
    deliverables: [
      "Microsoft 365 administration and adoption",
      "Technology unification across locations",
      "Release management and delivery",
      "Vendor selection, procurement, and contract management",
      "Websites and web applications",
      "Database administration and reliability",
      "Quality assurance, testing, and project management",
    ],
  },
  {
    slug: "destination-intelligence",
    example: "For example: an event impact calculator and a weekly destination intelligence package for a board.",
    title: "Destination and tourism intelligence",
    summary:
      "Feeder-market analysis, visitor and lodging insight, and economic impact reporting for destination organizations.",
    deliverables: [
      "Feeder-market and visitor segment analysis",
      "Hotel performance and segment forecasting",
      "Length-of-stay and economic impact modeling",
      "Event impact and visitor spend reporting",
      "Weekly intelligence packages for executives and boards",
    ],
  },
];

export const builds = [
  {
    title: "Dashboards that answer one question at a time",
    body: "Every section opens with the question it answers. Summaries follow every filter, and the layout fits a phone with no sideways scrolling.",
  },
  {
    title: "A quality gate before every publish",
    body: "Pipelines check each refresh before it ships, so a zero or a missing value never reaches a board deck as if it were real.",
  },
  {
    title: "Deterministic automation where accuracy matters",
    body: "When the answer must be exact, we build rules and geometry engines, not generative guesses, and surface them through a conversational agent.",
  },
  {
    title: "Decisions with a confidence level",
    body: "Agents and apps score every choice with statistical methods and proven algorithms, show how sure they are, and hand uncertain cases to a person.",
  },
  {
    title: "AI agents on the tools you already use",
    body: "Agents that sit on your dashboards and Microsoft 365, governed by written policy, so teams get answers without new software to learn.",
  },
];

export const steps = [
  { title: "Define the decision", body: "We start with the question leadership needs answered and how success will be measured." },
  { title: "Trace the data", body: "We map where the data lives, where it goes, and what limits its quality." },
  { title: "Build, govern, and verify", body: "We build the pipeline, model, or tool, and check every number against its source." },
  { title: "Tell the story", body: "We deliver the insight in the format your audience reads, with a clear next step." },
];

// Each highlight belongs to a practice we sell, so proof always matches the service.
// slug points to the matching consulting page; sector is the practice label shown.
export const results = [
  { value: "16 years", text: "of building business intelligence: dashboards, KPI frameworks, and executive reporting", sector: "Business intelligence", slug: "business-intelligence-consultant", key: true },
  { value: "$200,000+", text: "saved through budget forecasting that cut unnecessary spending 15%", sector: "Business intelligence", slug: "business-intelligence-consultant", key: false },
  { value: "34+", text: "SQL reports built for network operations at a national telecommunications provider", sector: "Business intelligence", slug: "business-intelligence-consultant", key: false },
  { value: "Forecasts", text: "of children served that helped a child welfare agency secure more funding", sector: "Predictive analytics", slug: "business-intelligence-consultant", key: false },
  { value: "1,000s", text: "of datasets integrated, cleaned, and governed across several data industries", sector: "Data governance", slug: "data-governance-consultant", key: true },
  { value: "30+", text: "data sources centralized, each with a named data steward, so every department retrieves its own data", sector: "Data governance", slug: "data-governance-consultant", key: false },
  { value: "140,000", text: "records repaired: 60,000 duplicates removed and 80,000 completed with accurate data", sector: "Data integrity", slug: "data-governance-consultant", key: false },
  { value: "$107,000", text: "saved by migrating to a new data management platform", sector: "Data architecture", slug: "data-governance-consultant", key: false },
  { value: "One", text: "definition for every metric, set in data dictionaries and catalogs so every report measures the same way", sector: "Data catalogs and dictionaries", slug: "data-governance-consultant", key: false },
  { value: "Millions", text: "of geolocation records and data points turned into visitor and market intelligence", sector: "Tourism analytics", slug: "tourism-analytics-consultant", key: false },
  { value: "+1 night", text: "model estimating the added visitor spend when stays extend, anchored to sourced totals", sector: "Economic impact", slug: "tourism-analytics-consultant", key: false },
  { value: "Events", text: "impact dashboards for a major resort's meetings and events: visitation, spending, and venue bookings", sector: "Event impact", slug: "tourism-analytics-consultant", key: false },
  { value: "Every month", text: "an AI content platform serving a continuous stream of visitors, kept current with governed data", sector: "AI strategy", slug: "ai-consultant", key: true },
  { value: "Org-wide", text: "AI rollout with connectors, written guardrails, and weekly hands-on training", sector: "AI strategy", slug: "ai-consultant", key: false },
  { value: "Bootcamp", text: "AI training series where staff build working prompts, templates, and automations for their own jobs", sector: "AI training", slug: "ai-consultant", key: false },
  { value: "AI search", text: "visibility built into this site: AI crawler access, structured business data, and answer-first pages", sector: "AI search visibility", slug: "ai-consultant", key: false },
  { value: "Agents", text: "and apps built to run real work, from a personal executive assistant to a data catalog concierge", sector: "AI agents and apps", slug: "ai-agent-development", key: false },
  { value: "Web apps", text: "insight reports, calculators, and dashboards deployed as live web apps for leaders and partners", sector: "Custom applications", slug: "ai-agent-development", key: false },
  { value: "20%", text: "lower IT risk level, clearing the way for national accreditation", sector: "Cybersecurity", slug: "cybersecurity-consultant", key: false },
  { value: "6 years", text: "leading IT security at a national telecommunications and cable provider", sector: "Cybersecurity", slug: "cybersecurity-consultant", key: false },
  { value: "CTPRP", text: "Certified Third Party Risk Professional, assessing the security risk of vendors and suppliers", sector: "Third-party risk", slug: "cybersecurity-consultant", key: false },
  { value: "SOX", text: "compliance validated through system testing on production servers", sector: "Compliance", slug: "cybersecurity-consultant", key: false },
  { value: "50%", text: "less outside IT support after launching an internal help desk", sector: "IT strategy", slug: "technology-strategy-consultant", key: false },
  { value: "40%", text: "lower IT infrastructure cost after a network equipment upgrade", sector: "IT strategy", slug: "technology-strategy-consultant", key: false },
  { value: "100+", text: "applications released to production through the software development life cycle", sector: "IT strategy", slug: "technology-strategy-consultant", key: false },
  { value: "100+", text: "branch office installations and moves coordinated for a national financial services firm", sector: "IT strategy", slug: "technology-strategy-consultant", key: false },
  { value: "About 50", text: "defects caught in medical device firmware, hardware, and software before clinical validation", sector: "Quality assurance", slug: "technology-strategy-consultant", key: false },
  { value: "15 years", text: "advising city government and schools on technology needs, requirements, and projects run to closure", sector: "IT strategy", slug: "technology-strategy-consultant", key: false },
  { value: "$250,000+", text: "saved by negotiating a three-building consolidation about 40% under budget", sector: "Vendor negotiation", slug: "vendor-selection-consultant", key: true },
  { value: "About $5,000", text: "a month cut from third-party vendor contracts through negotiation and service management", sector: "Vendor negotiation", slug: "vendor-selection-consultant", key: false },
];

export const resultsNote =
  "Highlights from the founders' careers, from their resumes, LinkedIn profiles, and statements (December 2026). Employer and client names are withheld.";

export const people = [
  {
    name: "John Picou",
    linkedin: "https://www.linkedin.com/in/johnpicou/",
    tags: ["Co-founder", "BI, data, and AI"],
    short:
      "John has spent 16 years connecting data, AI, and governance into decision-ready intelligence across healthcare, child welfare, agriculture, destination marketing, and technology. He has integrated thousands of datasets and millions of geolocation data points, and serves on the TTRA International Board of Directors and the GWTTRA board.",
    full: [
      "John leads GloCon's business intelligence, data architecture, and AI practice. He calls his approach an Enterprise Operating System: data pipelines, AI models, governance structures, and operational processes connected into one intelligence framework.",
      "Over 16 years he has integrated, cleaned, and governed thousands of datasets across several data industries and turned millions of geolocation records and data points into location intelligence. He started as a database administrator in agriculture and healthcare, keeping more than 2,000 production databases running for 24/7 clinical systems, and built a central database connecting every online course for a university doctoral program.",
      "In child welfare, he led data management and business intelligence: a forecast of children served that helped secure more funding, a three-building consolidation delivered about 40% under budget, more than $200,000 in savings from budget forecasting, and a 20% lower IT risk level that cleared the way for national accreditation.",
      "In destination marketing, he leads business intelligence and technology as one function: 30 data sources centralized for every department, an internal help desk that halved outside support costs, AI platforms and dashboards for executives and partners, and an organization-wide AI rollout. He has studied global IT development in China, Costa Rica, Brazil, Jordan, and the United Arab Emirates, and serves on the International Board of Directors of TTRA, the Travel and Tourism Research Association, and on the GWTTRA board.",
    ],

    creds: [
      "Master of Global Management, Thunderbird School of Global Management",
      "M.S., Global Technology and Development, Arizona State University",
      "MBA and M.A., Information Technology Management, Webster University",
      "B.S., Management Information Systems, Harris-Stowe State University",
      "Executive Decision Making with Data Science, UC Berkeley Haas Executive Education",
      "MCSE: Data Management and Analytics, Microsoft",
      "Data Engineering and Python, DataCamp",
      "ITIL v3 Foundations",
      "CompTIA A+",
    ],
  },
  {
    name: "Michael Stewart",
    linkedin: "https://www.linkedin.com/in/michaelstewart2/",
    tags: ["Co-founder", "Cybersecurity and risk"],
    short:
      "Michael brings more than 20 years in information technology, including six years leading IT security at a national telecommunications provider. He is a Certified Third Party Risk Professional.",
    full: [
      "Michael leads GloCon's cybersecurity, IT governance, and risk practice. His career spans infrastructure, quality assurance, release management, data analytics, and security leadership, with more than 20 years in information technology.",
      "From 2017 to 2023, he was senior manager of IT security at a national telecommunications and cable provider. Earlier, at a national telecommunications company, he managed releases for more than 100 applications, built more than 34 SQL reports for network operations, and led defect management and trend analysis.",
      "He has worked across pharmaceuticals as a senior business systems analyst, managed healthcare as a data analyst reconciling core data, medical devices as a test engineer validating clinical software, financial services as a quality assurance analyst and installation coordinator for more than 100 branch offices, and government finance systems as a technical analyst.",
      "Since 2011, he has advised municipal and education clients independently, assessing technology needs, gathering requirements, and running projects from initiation through closure. He is a Certified Third Party Risk Professional and speaks Spanish.",
    ],
    creds: [
      "M.S., Cybersecurity, Webster University",
      "Graduate Certificate, Threat and Detection, Webster University",
      "MBA, Information Technology Project Management, Lindenwood University",
      "B.S., Management Information Systems, University of Missouri, Saint Louis",
    ],
  },
];

export const industries = [
  "Tourism and destination marketing",
  "Healthcare",
  "Pharmaceuticals and medical devices",
  "Nonprofit and child welfare",
  "Agriculture",
  "Telecommunications",
  "Financial services",
  "Retail",
  "Municipal government",
  "Education",
];

export const compliance = ["HIPAA", "PCI", "21 CFR 11", "ISO", "GxP", "Sarbanes-Oxley", "GDPR"];

export const audiences = [
  {
    title: "Destination and hospitality organizations",
    body: "Visitor, lodging, and economic impact intelligence that boards can read in minutes and act on the same week.",
  },
  {
    title: "Public sector and municipalities",
    body: "Transparent reporting, secure systems, and technology plans that hold up to public scrutiny.",
  },
  {
    title: "Nonprofits",
    body: "Clean data, affordable systems, and reporting that shows funders the outcomes behind the mission.",
  },
  {
    title: "Healthcare and life sciences",
    body: "Governed data and security programs built for regulated environments.",
  },
  {
    title: "Managed service providers",
    body: "A specialist partner for AI, automation, and analytics projects your clients ask for.",
  },
  {
    title: "Growing businesses",
    body: "The analytics, AI, and security a larger company has, sized for the team you have today.",
  },
];

export const serviceAreas = [
  "Custom programming and systems design",
  "Computer facilities management",
  "Administrative and management consulting",
  "Data processing and hosting",
  "IT training and professional development",
];

export const fields = [
  {
    slug: "destination-hospitality",
    title: "Tourism, destinations, and hospitality",
    lead: "Visitor, lodging, and economic impact intelligence that boards read in minutes.",
    opportunities: [
      "Hotel performance, visitor, and spend data unified in one board-ready dashboard",
      "Length-of-stay and economic impact models with every input traced to a source",
      "Event impact reporting for convention, sports, and festival calendars",
      "Weekly intelligence packages: newsletter, PDF, and live dashboard",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare and life sciences",
    lead: "Governed data and security programs built for regulated environments.",
    opportunities: [
      "Database operations and reliability for 24/7 clinical systems",
      "HIPAA, 21 CFR 11, and GxP-aware data governance",
      "Third-party and vendor risk programs for regulated suppliers",
      "Operational dashboards that clinical and finance leaders both trust",
    ],
  },
  {
    slug: "nonprofit",
    title: "Nonprofits and child welfare",
    lead: "Clean data and affordable systems that show funders the outcomes behind the mission.",
    opportunities: [
      "Duplicate-record cleanup and data quality remediation",
      "Outcome reporting for boards, funders, and grant renewals",
      "Technology unification across multiple locations, on budget",
      "Practical AI policy and training for small teams",
    ],
  },
  {
    slug: "public-sector",
    title: "Municipal government and education",
    lead: "Transparent reporting and secure systems that hold up to public scrutiny.",
    opportunities: [
      "Civic dashboards and public-facing performance reporting",
      "Technology needs assessments and requirements gathering",
      "Project delivery from initiation through closure",
      "Security assessments and policy for public agencies and schools",
    ],
  },
  {
    slug: "enterprise",
    title: "Telecommunications, financial services, and retail",
    lead: "Security leadership and release discipline for complex enterprises.",
    opportunities: [
      "IT security program leadership and governance, risk, and compliance",
      "PCI, Sarbanes-Oxley, ISO, and GDPR-aware controls",
      "Release management that moves applications to production safely",
      "Partner and program ROI analytics",
    ],
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    lead: "Field, supply, and market data turned into operating decisions.",
    opportunities: [
      "Operational and supply analytics in one view",
      "Forecasting for seasonal demand and resources",
      "Data pipelines from the systems you already use",
      "Governed reporting for owners and partners",
    ],
  },
  {
    slug: "msp",
    title: "Managed service providers",
    lead: "A specialist partner for the AI, automation, and analytics projects your clients ask for.",
    opportunities: [
      "Deterministic automation surfaced through Copilot Studio and other agents",
      "Proof-of-concept scopes with clear IP and resale terms",
      "White-label analytics and dashboard builds",
      "AI readiness assessments for your client base",
    ],
  },
  {
    slug: "small-business",
    title: "Small and growing businesses",
    lead: "The analytics, AI, and security a larger company has, sized for your team.",
    opportunities: [
      "One dashboard or one automation to start",
      "Microsoft 365 setup, security, and adoption",
      "Websites and web applications",
      "A standing monthly BI and technology partner",
    ],
  },
];

// Deliverable types the founders have produced, described by capability only.
export const deliverables = [
  {
    title: "AI readiness assessments",
    what: "Staff surveys, department interviews, an evidence-labeled readiness score, and a transformation roadmap leadership can act on.",
    skills: ["Survey and interview design", "Readiness scoring frameworks", "Executive report writing"],
  },
  {
    title: "AI opportunity prioritization models",
    what: "Every use case scored for value and effort, placed on a quick-win matrix, costed, and sequenced into delivery waves.",
    skills: ["Value and effort scoring", "Formula-driven workbook design", "ROI and cost modeling"],
  },
  {
    title: "Organization-wide AI rollouts",
    what: "A managed AI workspace with connectors, permissions, branded skills and templates, written guardrails, and weekly hands-on training.",
    skills: ["AI platform administration", "Governance and guardrail design", "Training program design"],
  },
  {
    title: "Data dictionaries and metric definitions",
    what: "One shared definition for every metric, so every dashboard, deck, and report measures the same way.",
    skills: ["Data governance", "Metric design", "Technical documentation"],
  },
  {
    title: "Connected data platforms and automation",
    what: "Many sources joined into one model, with automated monthly board decks, approval workflows, and weekly executive overviews.",
    skills: ["Data integration and connectors", "Workflow automation", "Pipeline quality checks"],
  },
  {
    title: "Competitive analyses and SWOT studies",
    what: "Benchmarks against peer markets and competitors, ending in a clear executive conclusion and positioning.",
    skills: ["Market research", "Competitive benchmarking", "Strategic synthesis"],
  },
  {
    title: "Executive highlight reels and interactive presentations",
    what: "Scroll-story reels, interactive slide showcases, and live launch slides that turn a year of work into one clear story.",
    skills: ["Data storytelling", "Presentation design", "Interactive web builds"],
  },
  {
    title: "Animated insight reports",
    what: "News-style motion recaps generated from live data, ready for email, social, and board meetings.",
    skills: ["Motion design from data", "Editorial writing", "Automated publishing"],
  },
  {
    title: "Custom AI assistants and bots",
    what: "Assistants that answer from approved documents and data, with guardrails, human handoff, and usage reporting.",
    skills: ["Agent design", "Knowledge grounding", "Guardrails and testing"],
  },
  {
    title: "Custom agents and applications",
    what: "Agents and apps built around one process at a time: an executive assistant, a case tracker, a data catalog steward, a selection tool, or a guided service for your customers.",
    skills: ["Agent and app design", "Workflow automation", "Testing and monitoring"],
  },
  {
    title: "AI operating systems for destination organizations",
    what: "One AI strategy and a coordinated set of agents, each owning one operational job, from data requests and board reports to event impact, group leads, and visitor questions.",
    skills: ["AI strategy", "Agent design", "Tourism data"],
  },
  {
    title: "Decision and selection engines",
    what: "Every option scored with proven methods, such as weighted scoring, confidence intervals, forecasting, and optimization, so each recommendation shows how sure it is and why.",
    skills: ["Statistical modeling", "Optimization algorithms", "Explainable scoring"],
  },
  {
    title: "AI search visibility programs",
    what: "Crawler access, structured data, answer-first pages, and Google and Bing setup so AI assistants and search engines can find and cite you.",
    skills: ["Technical SEO", "Structured data", "Content strategy"],
  },
  {
    title: "ChatGPT ads and AI campaign measurement",
    what: "Campaigns in ChatGPT and other AI channels with AI-drafted, human-approved creative, conversion tracking, and return-on-spend reporting.",
    skills: ["Campaign setup", "Conversion tracking", "ROI reporting"],
  },
  {
    title: "Modern websites and data products",
    what: "Fast, accessible websites with animated charts, calculators, and dashboards your team can update.",
    skills: ["Web development", "Data visualization", "Accessibility"],
  },
  {
    title: "Industry primers and partner briefings",
    what: "Plain-language explainers that show a partner or new team how a market works and what the data says about it.",
    skills: ["Subject research", "Instructional design", "Visual explanation"],
  },
];

// The delivery pathway: a real sequence. Each stage builds on the one before it.
export const pathway = [
  {
    slug: "data-foundation",
    stage: "Data foundation",
    lead: "Every AI tool and dashboard is only as good as the data underneath it. We start here.",
    items: [
      { name: "Data structuring", what: "Messy exports, spreadsheets, and system tables reshaped into clean, related models that can be queried and trusted.", example: "For example: 30 monthly vendor spreadsheets reshaped into one related model that a dashboard can query." },
      { name: "Data dictionaries and catalogs", what: "Every dataset and metric documented in plain language: what it means, where it lives, who owns it, and how it is calculated.", example: "For example: a catalog listing every reporting source with its owner and refresh schedule, and a dictionary that defines each metric once." },
      { name: "Data governance", what: "Ownership, access rules, approval paths, and shared definitions that keep every department measuring the same way.", example: "For example: named data owners, role-based access, and a quarterly governance review." },
      { name: "Data infrastructure", what: "Connectors, pipelines, and a central reporting layer that join many systems into one source of truth.", example: "For example: scheduled pipelines that load vendor reports into one governed reporting layer." },
      { name: "Data integrity", what: "Validation rules, duplicate detection, reconciliation, and anomaly flags so numbers hold up when leadership asks.", example: "For example: a cleanup that removed more than 60,000 duplicate records." },
    ],
    skills: ["Data modeling", "Metric design", "Pipeline engineering", "Quality assurance"],
  },
  {
    slug: "ai-strategy",
    stage: "AI strategy and enablement",
    lead: "Once the data is ready, we help your team put AI to work safely, starting with the wins that pay back fastest.",
    items: [
      { name: "AI readiness assessment", what: "Staff surveys, department interviews, and an evidence-labeled readiness score with a clear action plan.", example: "For example: a survey of every department and leader interviews, scored into a report with five quick wins." },
      { name: "Opportunity prioritization", what: "Every use case scored for value and effort, sorted into quick wins and long-term changes, and sequenced into delivery waves.", example: "For example: 40 use cases on a value and effort matrix with a 90-day first wave." },
      { name: "Organization-wide rollout", what: "A managed AI workspace with connectors, permissions, branded templates, and written guardrails.", example: "For example: an AI workspace connected to email, calendars, and shared files, with branded templates." },
      { name: "Training and adoption", what: "Hands-on bootcamps, weekly sessions, office hours, and role-based guides so people use the tools well.", example: "For example: a weekly bootcamp where every session ends with a working automation." },
      { name: "Workflow automation and agents", what: "Recurring reports, digests, approvals, and triage that run on their own, with a person approving what matters.", example: "For example: a daily task digest assembled from email and calendars." },
      { name: "Custom agents and applications", what: "Agents and apps that run a process end to end, from a personal executive assistant to case tracking, data catalog upkeep, and guided services, with a person approving what matters.", example: "For example: a personal executive assistant that drafts replies in your voice for approval." },
      { name: "Decision and selection engines", what: "Choices backed by statistical methods and proven algorithms, with a confidence level on every recommendation and low-confidence cases routed to a person.", example: "For example: three options compared with 95% confidence ranges and a recommendation only when they separate." },
      { name: "Custom AI assistants and bots", what: "Assistants that answer from your own documents and data, for staff or customers, on your website, in Teams, or inside ChatGPT, Claude, and Copilot.", example: "For example: a data concierge that answers staff questions from approved sources and cites each one." },
      { name: "ChatGPT, Claude, and Copilot setup", what: "Business accounts configured and connected to your tools, with company knowledge, templates, permissions, and training so every team uses them well.", example: "For example: business accounts with company knowledge, permissions, and role-based templates." },
      { name: "ChatGPT ads and AI-assisted campaigns", what: "Ads set up in ChatGPT and other AI channels, creative drafted with AI and approved by your team, and conversion tracking with a dashboard that shows what each dollar returned.", example: "For example: a ChatGPT ad campaign with conversion tracking and a return-on-spend dashboard." },
      { name: "AI search visibility", what: "Make your organization easy for ChatGPT, Gemini, Claude, Perplexity, and Google to find and cite: crawler access, structured data, answer-first content, and search console setup.", example: "For example: AI crawler access, structured business data, and answer-first service pages, like this site." },
    ],
    skills: ["Readiness frameworks", "ROI modeling", "Prompt and agent design", "Change management", "Search and AI visibility"],
  },
  {
    slug: "cyber-strategy",
    stage: "Cybersecurity strategy",
    lead: "More data and more AI mean more to protect. We build the controls in, not on.",
    items: [
      { name: "Security governance", what: "Policies, roles, and an operating rhythm that leadership can see and auditors can follow.", example: "For example: a policy set with acceptable use, access, incident response, and AI data handling." },
      { name: "Access and identity controls", what: "Role-based access, multifactor sign-in, and least-privilege rules across every system and AI tool.", example: "For example: multifactor sign-in everywhere and credentials for automated jobs kept in a key vault." },
      { name: "AI and data guardrails", what: "Clear rules for what data AI may touch, what stays read-only, and where a human must approve.", example: "For example: a browser automation guardrail with confirmation before any submit, send, or delete." },
      { name: "Awareness training", what: "Phishing simulations and short, practical training that changes behavior across the whole team.", example: "For example: monthly phishing simulations with a click-rate trend for leadership." },
      { name: "Compliance readiness", what: "Controls mapped to the frameworks your industry answers to, with evidence ready before anyone asks.", example: "For example: a control map for HIPAA, PCI, or Sarbanes-Oxley with current evidence for each control." },
    ],
    skills: ["Risk assessment", "Identity management", "Policy writing", "Compliance mapping"],
  },
  {
    slug: "vendor-selection",
    stage: "Vendor and technology selection",
    lead: "The right product beats the most popular one. We find it, negotiate it, and make it work for you.",
    items: [
      { name: "Needs definition", what: "Requirements written from how your people actually work, not from a vendor's feature list.", example: "For example: a requirements document from staff interviews that vendors answer line by line." },
      { name: "Market scan and comparison", what: "Side-by-side evaluations of products and services on cost, fit, security, and support.", example: "For example: three platforms compared on three-year cost, security, and support." },
      { name: "Contract and renewal support", what: "Pricing, terms, and renewal timing reviewed so you pay for what you use.", example: "For example: overlapping subscriptions consolidated before a renewal date." },
      { name: "Implementation oversight", what: "Vendor work managed against clear milestones, so the product goes live as promised.", example: "For example: weekly milestone reviews with the vendor until go-live." },
      { name: "Ongoing vendor management", what: "Performance reviews and relationship management that keep partners accountable.", example: "For example: a quarterly vendor scorecard on uptime, support, and cost." },
    ],
    skills: ["Requirements analysis", "Procurement", "Negotiation", "Project management"],
  },
];

// Opportunities we find in a typical readiness assessment, by function. Generic by design.
export const opportunities = [
  { area: "Marketing", items: ["ROI dashboards with drafted variance commentary", "Social captions, alt text, and scheduling", "Paid media pacing alerts", "Plain-language questions over approved datasets", "Brand-voice assistant grounded in your playbook"] },
  { area: "Sales and partnerships", items: ["Automated partner value report cards", "Invoicing and collections sequencing", "Engagement scoring across channels", "Prospect research and tailored deck assembly", "Inbox triage with approval"] },
  { area: "Operations and services", items: ["Roadmap and business case drafting", "Meeting notes with action items and approval routing", "Single initiative tracker with risk summaries", "Standard post-project recaps"] },
  { area: "Events and scheduling", items: ["Daily email task digests", "One self-updating task list from email and calendars", "Contract intake that pre-fills your CRM", "Multi-source monthly report assembly"] },
  { area: "Human resources", items: ["Performance review drafting and routing", "Onboarding checklists and communications", "Policy assistant that answers with citations", "Record discrepancy checks across systems"] },
  { area: "Finance", items: ["Month-end tie-outs mapped to templates", "Variance analysis with first-draft commentary", "Invoice policy and documentation pre-checks", "Read-only anomaly detection on daily reviews"] },
  { area: "Technology and data", items: ["Ticket triage and deployment tracking agents", "Survey results moved from PDFs into dashboards", "One executive value view across departments", "A data catalog with shared definitions"] },
];

export const aiPlatforms = ["Claude", "ChatGPT", "Microsoft Copilot", "Google Gemini", "Perplexity"];
