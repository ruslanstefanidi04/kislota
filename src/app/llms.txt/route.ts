import {
  CLIP_ORDER,
  MUSIC_ORDER,
  allMusic,
  clips,
  music,
  movies,
  vids,
} from "@/shared/data/catalog";
import { getSiteUrl } from "@/shared/lib/site";

export function GET() {
  const clipCount = CLIP_ORDER.reduce((n, key) => n + clips[key].length, 0);
  const musicCount = allMusic().length;
  const body = [
    "# SVISTOK",
    "",
    "SVISTOK - clips and music.",
    `Site: ${getSiteUrl()}`,
    "",
    "## Sections",
    `- /clips (${clipCount})`,
    `- /music (${musicCount})`,
    `- /vids (${vids.length})`,
    `- /movies (${movies.length})`,
    "- /sites",
    "- /hacks",
    "- /about",
    "",
    "## Clip categories",
    ...CLIP_ORDER.map((key) => `- ${key}: ${clips[key].length}`),
    "",
    "## Music categories",
    ...MUSIC_ORDER.map((key) => `- ${key}: ${music[key].length}`),
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
