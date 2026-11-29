"use client";

import {
  CLIP_ORDER,
  allMusic,
  clips,
  imdbUrl,
  movies,
  vids,
  watchUrl,
} from "@/shared/data/catalog";
import { weirdSites } from "@/shared/data/sites";

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]!;
}

export function RandomButton({ label }: { label: string }) {
  function go() {
    const allClips = CLIP_ORDER.flatMap((key) => clips[key]);
    const tracks = allMusic();
    const bucket = Math.floor(Math.random() * 5);
    if (bucket === 0 && allClips.length) {
      window.location.assign(watchUrl(pick(allClips).id));
      return;
    }
    if (bucket === 1 && tracks.length) {
      window.location.assign(watchUrl(pick(tracks).id));
      return;
    }
    if (bucket === 2 && vids.length) {
      window.location.assign(watchUrl(pick(vids).id));
      return;
    }
    if (bucket === 3 && movies.length) {
      window.location.assign(imdbUrl(pick(movies).imdbId));
      return;
    }
    if (weirdSites.length) {
      window.location.assign(pick(weirdSites).url);
      return;
    }
  }

  return (
    <button className="acid-btn ghost" type="button" onClick={go}>
      {label}
    </button>
  );
}
