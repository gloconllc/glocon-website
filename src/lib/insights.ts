export type Insight = {
  slug: string;
  title: string;
  description: string;
  published: string; // ISO date
  label: string;
  sections: { heading?: string; paragraphs?: string[]; list?: string[] }[];
  related?: { href: string; label: string };
};

export const insights: Insight[] = [
  {
    slug: "choosing-ai-data-cybersecurity-consultant",
    title: "How to choose an AI, data, and cybersecurity consultant",
    description:
      "Seven questions to ask before you hire help with AI, data, or cybersecurity, and what good answers sound like.",
    published: "2026-12-02",
    label: "Buying guide",
    sections: [
      {
        paragraphs: [
          "AI, data, and security work are connected. An AI tool is only as reliable as the data beneath it, and every new tool adds something to protect. The right consultant sees all three together. These seven questions help you tell the difference.",
        ],
      },
      { heading: "1. Do they start with your data?", paragraphs: ["Ask how they check data quality, definitions, and ownership before building anything. Good answers mention data dictionaries, validation rules, and one shared definition per metric."] },
      { heading: "2. Can they show how they prioritize?", paragraphs: ["A strong partner scores each opportunity for value and effort, starts with quick wins, and plans larger changes in waves. Be cautious of anyone who proposes a large build before measuring readiness."] },
      { heading: "3. How do they keep AI safe?", paragraphs: ["Look for written guardrails: what data AI may touch, what stays read-only, and where a person must approve. Ask how they train staff and who supports them after launch."] },
      { heading: "4. Is security built in or added later?", paragraphs: ["Ask which controls they review, such as multifactor sign-in, patching, backups, and least-privilege access, and how they report progress to leadership."] },
      { heading: "5. Are they independent of vendors?", paragraphs: ["A consultant who earns commissions on a product may not recommend the best fit. Ask how they compare options and whether they help with contracts and renewals."] },
      { heading: "6. Will your team own the result?", paragraphs: ["You should receive documentation, definitions, and training, so the work keeps running without the consultant."] },
      { heading: "7. Will they take a small first step?", paragraphs: ["A good partner can scope one report, one automation, or one assessment that proves value before a larger commitment."] },
      {
        heading: "How GloCon answers these questions",
        paragraphs: [
          "GloCon Solutions works in that order: data foundation first, then AI strategy, cybersecurity, and vendor selection. Our founders lead this work every day as hands-on technology and business intelligence leaders, and we start with the smallest step that answers your question.",
        ],
      },
    ],
    related: { href: "/deliverables", label: "See what we deliver" },
  },
  {
    slug: "executive-dashboard-questions",
    title: "Five questions to answer before you build an executive dashboard",
    description:
      "Most dashboards fail before the first chart is drawn. Answer these five questions first and your leadership team will use what you build.",
    published: "2026-12-02",
    label: "Business intelligence",
    sections: [
      {
        paragraphs: [
          "A dashboard is a decision tool. When it starts as a list of available metrics instead of a list of decisions, it becomes a wall of numbers that nobody opens twice. We ask five questions before we design a single view.",
        ],
      },
      {
        heading: "1. What decision will this support?",
        paragraphs: [
          "Name the decision and the person who makes it. \"Where should we spend the next marketing dollar?\" leads to a very different view than \"How did last month go?\"",
        ],
      },
      {
        heading: "2. What question does each section answer?",
        paragraphs: [
          "Write the question as the section title. If a chart cannot be titled with a question, it probably does not belong on an executive view.",
        ],
      },
      {
        heading: "3. Where does each number come from, and how often does it refresh?",
        paragraphs: [
          "Every figure should trace to a named source and period. Leaders trust a dashboard when they can see where a number came from and when it was last updated.",
        ],
      },
      {
        heading: "4. What happens when data is missing?",
        paragraphs: [
          "A zero and a missing value are not the same thing. Build a quality check into the pipeline so empty or failed loads are held back instead of published as real results.",
        ],
      },
      {
        heading: "5. Where will it be read?",
        paragraphs: [
          "Many executives read on a phone between meetings. Design for a narrow screen first, with no sideways scrolling, and offer a board-ready PDF for the meeting itself.",
        ],
      },
      {
        heading: "The short version",
        list: [
          "Start from decisions, not metrics",
          "Title every view with a question",
          "Show source and period for every number",
          "Hold back missing data instead of reporting zeros",
          "Design for the phone, export for the boardroom",
        ],
      },
    ],
    related: { href: "/d3-visualization", label: "See these principles in the data lab" },
  },
  {
    slug: "value-of-one-more-night",
    title: "How to estimate what one more night is worth to your destination",
    description:
      "A simple, transparent method for estimating the direct visitor spend created when overnight guests stay one more night, and what it leaves out.",
    published: "2026-12-02",
    label: "Tourism economics",
    sections: [
      {
        paragraphs: [
          "Destination leaders often ask what it would mean if visitors stayed just one more night. The question is worth asking, because length of stay connects lodging, dining, retail, and attractions in one number. The answer is only as good as the inputs, so the method should be simple enough to check.",
        ],
      },
      {
        heading: "The direct spend method",
        list: [
          "Start with overnight visitor parties per year, from your lodging or visitor data",
          "Choose the share of parties that might add one night, and state why",
          "Multiply to get additional room nights",
          "Multiply room nights by the average daily rate for lodging spend",
          "Multiply room nights by daily spend outside lodging for dining, retail, and attractions",
        ],
      },
      {
        heading: "What the method leaves out",
        paragraphs: [
          "This gives direct spend only. Indirect and induced effects, tax revenue, and jobs require a sourced economic model, and they should be labeled as modeled estimates, not results. Mixing a direct estimate with a multiplier from a different study is the most common way these numbers go wrong.",
        ],
      },
      {
        heading: "Make every input traceable",
        paragraphs: [
          "Write down the source and period for each input. If a figure is an assumption, say so. A board will forgive a conservative estimate; it will not forgive a number nobody can explain.",
        ],
      },
    ],
    related: { href: "/d3-visualization#one-more-night", label: "Try the one more night calculator" },
  },
  {
    slug: "ai-readiness-checklist",
    title: "AI readiness: what to check before you buy another tool",
    description:
      "Before adding another AI product, check your data, your policies, and your people. A practical readiness checklist for leadership teams.",
    published: "2026-12-02",
    label: "AI enablement",
    sections: [
      {
        paragraphs: [
          "AI tools are easy to buy and hard to use well. The organizations that get value from AI tend to have three things in place first: data they trust, rules everyone understands, and people who know when to use the tool and when not to.",
        ],
      },
      {
        heading: "Data",
        list: [
          "Do you know where your most important data lives and who owns it?",
          "Is it clean enough that you would show it to your board today?",
          "Are access permissions current, so an AI assistant cannot surface what a person should not see?",
        ],
      },
      {
        heading: "Policy",
        list: [
          "Is there a written policy for what may and may not be shared with AI tools?",
          "Do people know how confidential information is handled?",
          "Is there a record of what AI-generated work was reviewed, and by whom?",
        ],
      },
      {
        heading: "People",
        list: [
          "Have staff been trained on the tools you already pay for?",
          "Do teams have a simple way to ask for help or report a problem?",
          "Is someone accountable for measuring whether the tool is saving time?",
        ],
      },
      {
        heading: "Start small",
        paragraphs: [
          "Pick one workflow with a clear owner and a measurable outcome. Prove it, document it, and then expand. A focused pilot that works is worth more than five tools nobody trusts.",
        ],
      },
    ],
    related: { href: "/services#ai-enablement", label: "Explore AI strategy and enablement" },
  },
  {
    slug: "deterministic-automation",
    title: "When accuracy matters, automate with rules, not guesses",
    description:
      "Generative AI is a strong interface, but some answers must be exact. Here is how we pair deterministic engines with conversational agents.",
    published: "2026-12-02",
    label: "Automation",
    sections: [
      {
        paragraphs: [
          "Generative AI is excellent at understanding a request and explaining a result. It is not the right tool for producing a measurement that must be exact every time. When a layout, a calculation, or a compliance check has to be correct, we build a deterministic engine and let the AI handle the conversation around it.",
        ],
      },
      {
        heading: "How the pattern works",
        list: [
          "A person asks in plain language through an agent they already use",
          "The agent calls a service that applies fixed rules, geometry, or formulas",
          "The service returns the exact result, with the reasons behind it",
          "The agent explains the result and shows the output",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "The same input always produces the same output, so results can be tested, audited, and trusted. Rules such as setbacks, thresholds, or policy limits live in one place where they can be reviewed and updated.",
        ],
      },
    ],
    related: { href: "/services#ai-enablement", label: "Explore AI and automation services" },
  },
];

export function getInsight(slug: string) {
  return insights.find((i) => i.slug === slug);
}
