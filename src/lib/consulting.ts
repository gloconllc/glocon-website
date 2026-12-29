// Consulting landing pages, one per need people search for.
// Each answers the question first, then shows concrete examples of the work.
// Examples describe the kind of work and deliverable; client and employer names are withheld.

export type ConsultingService = { name: string; what: string; example: string };
export type ConsultingPage = {
  slug: string;
  pillar: string;
  capability?: string;
  search: string; // the phrase people use when they look for this help
  title: string;
  h1: string;
  answer: string;
  signs: string[];
  services: ConsultingService[];
  tools: string[];
  lead: string;
  faqs: { q: string; a: string }[];
};

export const consulting: ConsultingPage[] = [
  {
    slug: "ai-consultant",
    pillar: "AI strategy and adoption",
    capability: "ai-enablement",
    search: "AI consultant",
    title: "AI consultant: AI strategy, readiness, and safe adoption",
    h1: "AI consulting that turns strategy into tools your team uses",
    answer:
      "GloCon Solutions is an AI consulting firm in Saint Louis, Missouri and Laguna Beach, California. We assess AI readiness, build an AI strategy and roadmap, roll out Claude, ChatGPT, Copilot, and Gemini with guardrails and training, and build custom agents that automate real work. We help organizations of every size, from one pilot to an organization-wide rollout.",
    signs: [
      "Staff are using AI tools on their own, with no policy or shared approach",
      "Leadership wants an AI strategy but does not know where to start",
      "You bought AI licenses and adoption stalled",
      "You need to know which AI use cases will pay back first",
    ],
    services: [
      { name: "AI readiness assessment", what: "Staff surveys, department interviews, and an evidence-labeled readiness score with a prioritized action plan.", example: "For example: a survey of every department and one-hour interviews with each leader, scored into a readiness report that names the five quick wins to start with." },
      { name: "AI strategy and roadmap", what: "Every use case scored for value and effort, costed, and sequenced into delivery waves leadership can fund.", example: "For example: 40 candidate use cases placed on a quick-win matrix, with a 90-day first wave and a 12-month roadmap." },
      { name: "AI platform rollout", what: "Claude, ChatGPT, Microsoft Copilot, or Gemini set up for business use with connectors, permissions, templates, and written guardrails.", example: "For example: an organization-wide AI workspace connected to email, calendars, and shared files, with branded templates and rules for what data AI may touch." },
      { name: "AI policy and guardrails", what: "Clear, written rules for acceptable use, data handling, consent, and human review.", example: "For example: an AI use policy, a browser automation guardrail, and a quarterly review of every automation against its approved request." },
      { name: "Training and adoption", what: "Bootcamps, weekly hands-on sessions, office hours, and role-based guides.", example: "For example: a weekly bootcamp series where each session ends with staff building one working prompt, template, or automation for their own job." },
      { name: "AI search visibility", what: "Make your organization easy for ChatGPT, Gemini, Claude, Perplexity, and Google to find and cite.", example: "For example: crawler access for AI search agents, structured business data, answer-first service pages, and Google and Bing search console setup." },
    ],
    tools: ["Claude", "ChatGPT", "Microsoft Copilot and Copilot Studio", "Google Gemini", "Perplexity", "Power Automate"],
    lead: "Led by John Picou, co-founder and BI, data, and AI lead, who runs an organization-wide AI rollout and training program as a technology executive.",
    faqs: [
      { q: "What does an AI consultant do?", a: "An AI consultant helps you decide where AI will help, sets up the tools safely, trains your people, and builds the automations and agents that do the work. At GloCon we start with a readiness assessment and end with tools your team uses every week." },
      { q: "How much does AI consulting cost?", a: "It depends on scope. Many clients start with a fixed-price readiness assessment or one pilot automation, then expand. We quote after a first conversation and tell you plainly what fits your budget." },
      { q: "Which AI platform should we use?", a: "It depends on your data, your existing software, and your security needs. We compare Claude, ChatGPT, Copilot, and Gemini against how your team works and recommend the fit, not the most popular name." },
      { q: "Can you help a small business adopt AI?", a: "Yes. A small business can start with one workflow, such as email triage or proposal drafting, and a short written policy. We size the work to your team." },
    ],
  },
  {
    slug: "ai-agent-development",
    pillar: "AI agents and apps",
    capability: "agents-apps",
    search: "AI agent developer",
    title: "AI agent and custom app development: automate processes and decisions",
    h1: "Custom AI agents and apps that run your processes",
    answer:
      "GloCon Solutions builds custom AI agents and applications that automate processes, workflows, and selections end to end. Every decision is scored with statistical methods and proven algorithms, carries a confidence level, and goes to a person when the evidence is thin. We build personal executive assistants, data catalog and governance agents, decision engines, and customer-facing apps.",
    signs: [
      "Your team repeats the same steps every week: copy, check, route, and report",
      "Decisions depend on one person's judgment and nobody can see why",
      "You want an assistant that knows your documents, calendar, and data",
      "Customers wait on manual intake, case updates, or approvals",
    ],
    services: [
      { name: "Personal executive assistant", what: "An agent that triages email, drafts replies in your voice, prepares briefings, and tracks follow-ups.", example: "For example: a morning brief that lists the day's meetings with context, flags urgent email, and drafts replies for approval." },
      { name: "Process and workflow agents", what: "Agents that take in a request, check the data, act, and report, with a person approving what matters.", example: "For example: a request intake agent that reads a form, checks for missing fields, assigns the ticket, and posts a weekly summary." },
      { name: "Decision and selection engines", what: "Every option scored with weighted scoring, confidence intervals, forecasting, or optimization, with the reasons shown.", example: "For example: a selection tool that compares three options, shows a 95% confidence range for each, and recommends one only when the evidence separates them." },
      { name: "Data catalog and governance agents", what: "Agents that document datasets, check definitions, and flag quality problems before they reach a report.", example: "For example: an agent that answers staff data questions from approved sources, cites each source, and routes the rest to the data team." },
      { name: "Customer-facing applications", what: "Guided web apps for intake, case tracking, calculators, and self-service.", example: "For example: a guided web app that walks a customer through each step of a service, stores documents securely, and shows progress at every stage." },
      { name: "Geometry and rules engines", what: "Deterministic engines for work that must be exact, surfaced through a conversational agent.", example: "For example: a layout engine that places equipment on a measured surface by geometry, not guesswork, and returns an annotated image." },
    ],
    tools: ["Claude and the Model Context Protocol", "Microsoft Copilot Studio", "Azure", "Power Automate", "Python and TypeScript", "Next.js"],
    lead: "Led by John Picou, who builds agents on top of the dashboards and applications he already runs in production.",
    faqs: [
      { q: "What is an AI agent?", a: "An AI agent is software that takes a request, gathers the data it needs, decides what to do, and acts, such as filing a ticket, drafting an email, or updating a report. A well-built agent shows how confident it is and hands uncertain work to a person." },
      { q: "How do you keep an agent from making bad decisions?", a: "We validate the data first, score options with proven methods, measure confidence, test accuracy against past outcomes, and set a threshold below which the agent asks a person. Every action is logged." },
      { q: "Can you build an app, not only an agent?", a: "Yes. We build web applications, dashboards, calculators, and customer portals, with or without an AI layer." },
    ],
  },
  {
    slug: "business-intelligence-consultant",
    pillar: "Business intelligence",
    capability: "business-intelligence",
    search: "business intelligence consultant",
    title: "Business intelligence consultant: dashboards, KPIs, and forecasting",
    h1: "Business intelligence consulting leaders can act on",
    answer:
      "GloCon Solutions is a business intelligence consulting firm. We build executive dashboards, KPI frameworks, forecasts, and board-ready reports, connected to the data you already have. Every chart answers one question, every number traces to its source, and every report ends with a clear next step.",
    signs: [
      "Leaders get different numbers for the same metric",
      "Building the monthly board deck takes days of copy and paste",
      "You have data in many systems and no single view",
      "Your dashboards are not used because nobody trusts or understands them",
    ],
    services: [
      { name: "Executive dashboards", what: "One question per view, with a written summary that updates with every filter.", example: "For example: a monthly executive dashboard that joins lodging, visitor, web, and sales data in one view, with a plain-language summary at the top of each page." },
      { name: "KPI frameworks and scorecards", what: "A short list of measures tied to goals, each with an owner, a definition, and a target.", example: "For example: a department scorecard with 12 KPIs, each defined once in a shared metric dictionary." },
      { name: "Forecasting and predictive analytics", what: "Seasonal and segment forecasts with the method and assumptions written down.", example: "For example: a segment forecast that separates leisure and group demand and shows how each moves month to month." },
      { name: "Automated board and weekly reports", what: "Reports that assemble themselves from live sources and arrive on schedule.", example: "For example: a weekly executive overview and a monthly board deck generated from the same governed data, with approval before they go out." },
      { name: "Partner and program ROI reporting", what: "Report cards that show partners and funders what their investment returned.", example: "For example: automated partner value report cards that combine reach, engagement, and attributed spend." },
      { name: "Economic impact analysis", what: "Models that estimate visitor spend, ripple effects, taxes, and jobs, with every input sourced.", example: "For example: a one-more-night model that estimates the added spend when visitors extend their stay. Try one in our data lab." },
    ],
    tools: ["Power BI", "Microsoft Fabric", "Snowflake", "SQL", "Python", "D3", "Excel"],
    lead: "Led by John Picou, who has spent 16 years in business intelligence across healthcare, child welfare, agriculture, and destination marketing.",
    faqs: [
      { q: "What does a business intelligence consultant do?", a: "A BI consultant connects your data sources, defines your metrics, and builds the dashboards and reports leadership uses to decide. GloCon also sets up the quality checks that keep those numbers right." },
      { q: "Do we need new software?", a: "Usually not. We start with what you own, such as Excel, Microsoft 365, or Power BI, and recommend new tools only when the need is clear." },
      { q: "Can you fix one dashboard instead of rebuilding everything?", a: "Yes. Many engagements start with one report or one broken number." },
    ],
  },
  {
    slug: "data-governance-consultant",
    pillar: "Data governance, catalogs, and integrity",
    capability: "data-architecture",
    search: "data governance consultant",
    title: "Data governance consultant: data catalogs, dictionaries, quality, and pipelines",
    h1: "Data governance, catalogs, and pipelines you can trust",
    answer:
      "GloCon Solutions helps organizations structure, document, and govern their data. We build data catalogs and data dictionaries, set ownership and access rules, design pipelines on Azure, AWS, Microsoft Fabric, and Snowflake, and put quality gates in place so a wrong number never reaches leadership.",
    signs: [
      "Two departments define the same metric differently",
      "Nobody can say where a number came from or who owns it",
      "Duplicate or missing records break your reports",
      "You want AI tools but your data is not ready for them",
    ],
    services: [
      { name: "Data catalogs", what: "Every dataset listed with its owner, location, refresh schedule, and sensitivity.", example: "For example: a catalog of every reporting source, with who owns it, how often it refreshes, and which dashboards depend on it." },
      { name: "Data dictionaries and metric definitions", what: "One plain-language definition for every metric and field.", example: "For example: a metric dictionary that defines occupancy, average daily rate, and length of stay once, so every report measures the same way." },
      { name: "Data governance programs", what: "Ownership, access rules, approval paths, and a review rhythm.", example: "For example: a data and AI governance policy with named data owners, role-based access, and a quarterly review." },
      { name: "Pipelines and data infrastructure", what: "Automated ingestion and a central reporting layer that joins many systems.", example: "For example: scheduled pipelines that pull vendor reports, validate them, and load one governed model for every dashboard." },
      { name: "Data quality and integrity", what: "Validation rules, duplicate detection, reconciliation, and anomaly flags.", example: "For example: a cleanup that removed more than 60,000 duplicate records and restored reporting integrity." },
      { name: "Platform migration and database administration", what: "Moves and consolidations with reliability for systems that cannot go down.", example: "For example: a database platform migration that saved $107,000, and operation of more than 2,000 production databases for 24/7 clinical systems." },
    ],
    tools: ["Azure", "AWS", "Microsoft Fabric", "Snowflake", "SQL Server", "SharePoint", "Azure Key Vault"],
    lead: "Led by John Picou, who has managed more than 2,000 production databases and written data and AI governance policy as a technology executive.",
    faqs: [
      { q: "What is a data catalog?", a: "A data catalog is a searchable list of your datasets: what each one holds, where it lives, who owns it, and how current it is. It is how staff and AI tools find the right data." },
      { q: "What is the difference between a data catalog and a data dictionary?", a: "A catalog lists datasets. A dictionary defines the fields and metrics inside them. Most organizations need both." },
      { q: "Why does data governance matter for AI?", a: "AI answers are only as good as the data under them. Governance makes sure AI tools read approved, current, correctly defined data." },
    ],
  },
  {
    slug: "cybersecurity-consultant",
    pillar: "Cybersecurity, risk, and compliance",
    capability: "cybersecurity",
    search: "cybersecurity consultant",
    title: "Cybersecurity consultant: risk assessments, policy, and third-party risk",
    h1: "Cybersecurity consulting that leadership can see and fund",
    answer:
      "GloCon Solutions provides cybersecurity consulting: security risk assessments, security policy, identity and access controls, incident response planning, compliance readiness, and third-party vendor risk management. Our cybersecurity practice is led by a former senior manager of IT security at a national telecommunications provider and a Certified Third Party Risk Professional.",
    signs: [
      "You do not know which security controls are actually in place",
      "A customer, insurer, or auditor asked for security evidence",
      "Staff use AI tools and you have no rules for company data",
      "You rely on vendors and have never assessed their risk",
    ],
    services: [
      { name: "Security risk assessments", what: "A review of controls such as multifactor sign-in, patching, backups, and access, scored by likelihood and impact.", example: "For example: an assessment that rates six top risks before and after new controls, so leadership sees exactly what changed." },
      { name: "Security policy and governance", what: "Written policies, roles, and an operating rhythm auditors can follow.", example: "For example: an information security policy set with acceptable use, access, incident response, and AI data handling." },
      { name: "Identity and access controls", what: "Role-based access, multifactor sign-in, and least privilege across systems and AI tools.", example: "For example: least-privilege roles in Microsoft 365, with credentials for automated jobs stored in a key vault, not in scripts." },
      { name: "Phishing and awareness training", what: "Simulations and short training that change behavior.", example: "For example: monthly phishing simulations with a trend report showing the click rate falling over a year." },
      { name: "Third-party and vendor risk", what: "Vendor questionnaires, risk tiers, and contract security terms.", example: "For example: a vendor risk program that tiers every supplier and reviews the highest-risk ones each year." },
      { name: "Compliance readiness", what: "Controls mapped to the frameworks your industry answers to, with evidence ready.", example: "For example: a control map for HIPAA, PCI, or Sarbanes-Oxley with the evidence for each control filed and current." },
    ],
    tools: ["Microsoft 365 security", "Azure", "Identity and access management", "Phishing simulation platforms", "NIST-aligned frameworks"],
    lead: "Led by Michael Stewart, co-founder and cybersecurity and risk lead, with an M.S. in Cybersecurity, a graduate certificate in threat and detection, and the CTPRP credential.",
    faqs: [
      { q: "What does a cybersecurity consultant do?", a: "A cybersecurity consultant finds your biggest risks, puts the right controls and policies in place, trains your people, and prepares you for audits and incidents." },
      { q: "Do small organizations need a cybersecurity assessment?", a: "Yes. Small organizations are frequent targets because they have fewer controls. An assessment shows the few changes that reduce the most risk." },
      { q: "Can you assess our vendors?", a: "Yes. Third-party risk is a core practice, led by a Certified Third Party Risk Professional." },
    ],
  },
  {
    slug: "technology-strategy-consultant",
    pillar: "IT strategy and delivery",
    capability: "it-strategy",
    search: "IT strategy consultant",
    title: "Technology and IT strategy consultant: Microsoft 365, delivery, and modernization",
    h1: "Technology strategy and delivery, from plan to production",
    answer:
      "GloCon Solutions provides IT strategy and technology consulting: technology needs assessments, Microsoft 365 administration and adoption, technology unification across locations, release management, quality assurance, project management, and websites and web applications. We plan the work, then see it through to production.",
    signs: [
      "Each office or department runs different systems",
      "Projects stall between purchase and go-live",
      "Microsoft 365 is licensed but underused",
      "You need a technology plan for a board, funder, or budget cycle",
    ],
    services: [
      { name: "Technology needs assessments", what: "Requirements gathered from how your people work, ending in a costed plan.", example: "For example: a needs assessment for a school or municipal client, from interviews through a prioritized technology plan." },
      { name: "Microsoft 365 administration and adoption", what: "Tenant setup, security, Teams, SharePoint, and training.", example: "For example: global administration of a Microsoft 365 tenant, with SharePoint sites, Teams calling, and staff training." },
      { name: "Technology unification", what: "Systems standardized across locations on time and on budget.", example: "For example: a multi-location technology unification delivered 40% under budget." },
      { name: "Release management and quality assurance", what: "Testing and release discipline that moves applications to production safely.", example: "For example: more than 100 applications guided to production through the software development life cycle." },
      { name: "Project management", what: "Projects run from initiation through closure with clear milestones.", example: "For example: a project plan with scope, milestones, risks, and a weekly status report from kickoff to closure." },
      { name: "Websites and web applications", what: "Fast, accessible sites and apps your team can update.", example: "For example: this website, built as a custom Next.js site with animated charts and calculators." },
    ],
    tools: ["Microsoft 365", "Azure", "Jira", "SharePoint", "Next.js", "Vercel"],
    lead: "Led by both founders: John Picou on Microsoft 365, data, and web, and Michael Stewart on release management, quality assurance, and project delivery.",
    faqs: [
      { q: "What does an IT strategy consultant do?", a: "An IT strategy consultant aligns your technology with your goals: what to keep, what to replace, what to buy, and in what order, then helps deliver it." },
      { q: "Do you provide ongoing IT support?", a: "We act as a standing technology and BI partner for organizations that need the function without the headcount." },
      { q: "Do you work in Spanish?", a: "Yes. Michael Stewart speaks Spanish." },
    ],
  },
  {
    slug: "vendor-selection-consultant",
    pillar: "Vendor selection and negotiation",
    search: "vendor selection and negotiation consultant",
    title: "Vendor selection and negotiation consultant: find, compare, and contract technology",
    h1: "Vendor selection and negotiation that finds the right fit",
    answer:
      "GloCon Solutions helps organizations choose and negotiate technology products and services. We write requirements from how your people work, compare vendors side by side on cost, fit, security, and support, review contracts and renewals, and manage implementation so the product goes live as promised.",
    signs: [
      "A major contract or renewal is coming up",
      "You pay for several tools that do the same thing",
      "Vendors are demoing features you may not need",
      "A purchased product never delivered what was promised",
    ],
    services: [
      { name: "Requirements definition", what: "Needs written from your workflows, not a vendor's feature list.", example: "For example: a requirements document built from staff interviews that every vendor must answer line by line." },
      { name: "Market scan and side-by-side comparison", what: "Products evaluated on cost, fit, security, and support.", example: "For example: a comparison of three analytics platforms with total cost over three years and a security review of each." },
      { name: "Contract and renewal negotiation", what: "Pricing, terms, and timing reviewed so you pay for what you use.", example: "For example: a renewal review that consolidates overlapping subscriptions before the contract date." },
      { name: "Vendor consolidation", what: "Overlap removed across tool categories.", example: "For example: a review of analytics, collaboration, security, and AI subscriptions that shows the savings from each consolidation. Try it in our data lab." },
      { name: "Implementation oversight", what: "Vendor work managed against milestones until go-live.", example: "For example: weekly milestone reviews with the vendor, with issues tracked to closure." },
      { name: "Third-party risk review", what: "Security and contract risk checked before you sign.", example: "For example: a vendor security questionnaire and risk tier completed before the purchase order." },
    ],
    tools: ["Requirements analysis", "Total cost of ownership modeling", "Negotiation", "Third-party risk frameworks"],
    lead: "Led by both founders, who manage vendors, procurement, and contracts as technology executives, with third-party risk led by Michael Stewart, CTPRP.",
    faqs: [
      { q: "Why use a consultant to choose a vendor?", a: "An independent consultant writes requirements from your needs, compares vendors fairly, and negotiates terms, so you avoid paying for features you will not use." },
      { q: "Do you take commissions from vendors?", a: "No. We work for you, not the vendor." },
    ],
  },
  {
    slug: "tourism-analytics-consultant",
    pillar: "Tourism and economic impact",
    capability: "destination-intelligence",
    search: "tourism data and destination analytics consultant",
    title: "Tourism analytics consultant: destination, hotel, and economic impact intelligence",
    h1: "Tourism and destination analytics boards can read in minutes",
    answer:
      "GloCon Solutions provides tourism and destination analytics for destination marketing organizations, tourism improvement districts, venues, and hotels: visitor and lodging dashboards, feeder-market analysis, length-of-stay and economic impact models, event impact reporting, and weekly intelligence packages for boards, plus AI strategy and AI agent systems built for destination teams. Our BI lead serves on the International Board of Directors of the Travel and Tourism Research Association and on the GWTTRA board.",
    signs: [
      "Your board wants proof of the return on tourism funding",
      "Lodging, visitor, and spend data sit in separate vendor reports",
      "You need an event or length-of-stay impact estimate",
      "You want a weekly intelligence package without building it by hand",
      "Your team wants AI, but each department is experimenting on its own",
    ],
    services: [
      { name: "Destination dashboards", what: "Lodging, visitor, web, and spend data in one board-ready view.", example: "For example: a destination pulse dashboard that combines hotel performance, visitor origin, and campaign results." },
      { name: "Feeder-market and segment analysis", what: "Where visitors come from, how long they stay, and what they spend.", example: "For example: a segment view showing that long-haul and international visitors stay longest." },
      { name: "Economic impact models", what: "Direct spend, ripple effects, taxes, and jobs, with sourced inputs.", example: "For example: an event impact calculator for attendees, nights, and daily spend. Try it in our data lab." },
      { name: "Weekly intelligence packages", what: "Newsletter, PDF, and live dashboard updated on a schedule.", example: "For example: a weekly report to a destination executive assembled from automated data feeds." },
      { name: "AI strategy for destination organizations", what: "A readiness assessment and an organization-wide AI plan built around how a destination team actually works.", example: "For example: interviews with every department, a readiness score, and a plan that names the first five jobs to automate." },
      { name: "AI agent systems for destinations", what: "A coordinated set of agents, each owning one operational job, on a shared and governed data foundation.", example: "For example: agents for data requests, board reporting, event impact, group leads, listings, and visitor questions, with a person approving what goes out." },
    ],
    tools: ["Lodging performance data", "Visitor location data", "Web analytics", "Tourism economic models", "Power BI and D3"],
    lead: "Led by John Picou, member of the TTRA International Board of Directors and the GWTTRA board.",
    faqs: [
      { q: "Do you work with tourism improvement districts?", a: "Yes. We build reporting for districts, destination organizations, venues, and hotels, sized to the budget." },
      { q: "Can you build an AI strategy for a destination marketing organization?", a: "Yes. We assess readiness, write the strategy, connect the data, and build a set of agents, each owning one job, such as data requests, board reports, event impact, group leads, and visitor questions, with guardrails and staff training." },
      { q: "Can you estimate the economic impact of an event?", a: "Yes. We build impact estimates from attendance, nights, and spending, with every input sourced and every assumption written down." },
    ],
  },
];

export const getConsulting = (slug: string) => consulting.find((c) => c.slug === slug);
export const consultingFor = (capability: string) => consulting.find((c) => c.capability === capability);
