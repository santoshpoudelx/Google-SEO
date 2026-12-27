import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/img/", "/blog/", "/_next/image"],
        disallow: ["/api/", "/dashboard", "/offline"],
        other: { "Content-Signal": "ai-train=yes, search=yes, ai-input=yes" },
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Google-Extended",
          "Bingbot",
          "Applebot-Extended",
          "CCBot",
          "Googlebot-Image",
        ],
        allow: ["/", "/img/", "/blog/", "/_next/image"],
        disallow: ["/api/", "/dashboard", "/offline"],
        other: { "Content-Signal": "ai-train=yes, search=yes, ai-input=yes" },
      },
    ],
    host: SITE,
    sitemap: `${SITE}/sitemap.xml`,
  };
}
