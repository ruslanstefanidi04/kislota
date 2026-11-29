import type { MetadataRoute } from "next";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";

export default function robots(): MetadataRoute.Robots {
  const index = shouldIndexSite();
  if (!index) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "GPTBot",
        allow: "/",
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
    ],
    sitemap: [`${getSiteUrl()}/sitemap.xml`],
  };
}
