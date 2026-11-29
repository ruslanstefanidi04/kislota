"use client";

import { useEffect, useRef } from "react";

const BG_VIDEO = "UBS4Gi1y_nc";

export function BgVideo() {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;

    function poke() {
      try {
        frame?.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: "playVideo", args: [] }),
          "*",
        );
        frame?.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: "mute", args: [] }),
          "*",
        );
      } catch {
        // ignore
      }
    }

    poke();
    const id = window.setInterval(poke, 4000);
    const onVis = () => {
      if (document.visibilityState === "visible") poke();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const src =
    `https://www.youtube-nocookie.com/embed/${BG_VIDEO}` +
    `?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3` +
    `&loop=1&playlist=${BG_VIDEO}&modestbranding=1&playsinline=1&rel=0` +
    `&cc_load_policy=0&enablejsapi=1`;

  return (
    <div className="acid-bg" aria-hidden>
      <iframe
        ref={ref}
        src={src}
        title=""
        allow="autoplay; encrypted-media; picture-in-picture"
        tabIndex={-1}
      />
      <div className="acid-bg-chrome" />
    </div>
  );
}
