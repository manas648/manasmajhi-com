import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const publicSiteRules = [
    { userAgent: "GPTBot", allow: "/", disallow: ["/api/"] },
    { userAgent: "ChatGPT-User", allow: "/", disallow: ["/api/"] },
    { userAgent: "ClaudeBot", allow: "/", disallow: ["/api/"] },
    { userAgent: "Google-Extended", allow: "/", disallow: ["/api/"] },
    { userAgent: "PerplexityBot", allow: "/", disallow: ["/api/"] },
    { userAgent: "Bytespider", allow: "/", disallow: ["/api/"] },
    { userAgent: "CCBot", allow: "/", disallow: ["/api/"] },
    { userAgent: "Amazonbot", allow: "/", disallow: ["/api/"] },
    { userAgent: "cohere-ai", allow: "/", disallow: ["/api/"] },
    { userAgent: "anthropic-ai", allow: "/", disallow: ["/api/"] },
    { userAgent: "OAI-SearchBot", allow: "/", disallow: ["/api/"] },
    { userAgent: "Meta-ExternalAgent", allow: "/", disallow: ["/api/"] },
    { userAgent: "Applebot", allow: "/", disallow: ["/api/"] },
    { userAgent: "Applebot-Extended", allow: "/", disallow: ["/api/"] },
    { userAgent: "DuckAssistBot", allow: "/", disallow: ["/api/"] },
    { userAgent: "YouBot", allow: "/", disallow: ["/api/"] },
    { userAgent: "Diffbot", allow: "/", disallow: ["/api/"] },
    { userAgent: "facebookexternalhit", allow: "/", disallow: ["/api/"] },
    {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
  ];

  return {
    rules: publicSiteRules,
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/image-sitemap.xml`,
    ],
    host: SITE_URL,
  };
}
