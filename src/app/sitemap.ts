import type { MetadataRoute } from "next";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!shouldIndexSite()) return [];
  const base = getSiteUrl();
  const paths = [
    "",
    "/clips",
    "/music",
    "/vids",
    "/movies",
    "/sites",
    "/hacks",
    "/about",
    "/llms.txt",
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}
