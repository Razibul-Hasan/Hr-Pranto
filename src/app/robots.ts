import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// "*" already allows every bot. Well-known ones are also named so the permission is explicit,
// and so any one of them can be changed later without touching the rest.
const SEARCH = [
  "Googlebot", "Googlebot-Image", "Bingbot", "Applebot", "DuckDuckBot", "YandexBot", "Baiduspider", "Slurp",
];
const SOCIAL_PREVIEWS = ["LinkedInBot", "facebookexternalhit", "Twitterbot", "WhatsApp", "Slackbot", "TelegramBot"];
// AI assistants and AI search, including crawlers that collect training data.
const AI = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Google-Extended",
  "PerplexityBot", "Perplexity-User", "Applebot-Extended", "Amazonbot", "meta-externalagent", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: SEARCH, allow: "/" },
      { userAgent: SOCIAL_PREVIEWS, allow: "/" },
      { userAgent: AI, allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
