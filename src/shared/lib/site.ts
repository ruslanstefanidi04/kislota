export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) return raw.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export function shouldIndexSite() {
  if (process.env.NEXT_PUBLIC_SEO_NOINDEX === "1") return false;
  if (process.env.NODE_ENV === "development") return false;
  if (process.env.VERCEL_ENV === "development") return false;
  if (process.env.SEO_INDEX_VERCEL === "1") return true;
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
  if (!url) return false;
  if (url.includes("vercel.app")) return false;
  return true;
}
