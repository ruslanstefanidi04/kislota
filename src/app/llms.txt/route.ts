import { CLIP_ORDER, clips, music } from "@/shared/data/catalog";
import { getSiteUrl } from "@/shared/lib/site";

export function GET() {
  const clipCount = CLIP_ORDER.reduce((n, key) => n + clips[key].length, 0);
  const body = [
    "# СВИСТОК",
    "",
    "СВИСТОК - клипы и музыка.",
    `Сайт: ${getSiteUrl()}`,
    "",
    "## Разделы",
    `- /clips (${clipCount})`,
    `- /music (${music.length})`,
    "- /sites",
    "- /hacks",
    "- /about",
    "",
    "## Категории",
    ...CLIP_ORDER.map((key) => `- ${key}: ${clips[key].length}`),
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
