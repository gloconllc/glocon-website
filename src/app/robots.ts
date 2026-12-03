import type { MetadataRoute } from "next";

// Search engines and AI assistants are welcome: we want GloCon to be found and cited.
const aiAgents = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended",
  "xAI-SearchBot", "GrokBot", "DuckAssistBot", "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiAgents, allow: "/" },
    ],
    sitemap: "https://gloconsolutions.com/sitemap.xml",
  };
}
