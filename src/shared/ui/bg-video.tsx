"use client";

import { useEffect, useRef } from "react";

const BG_VIDEO = "bcCQw4iv7uM";

export function BgVideo() {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;

    const origin = encodeURIComponent(window.location.origin);
    frame.src =
      `https://www.youtube.com/embed/${BG_VIDEO}` +
      `?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3` +
      `&loop=1&playlist=${BG_VIDEO}&modestbranding=1&playsinline=1&rel=0` +
      `&cc_load_policy=0&enablejsapi=1&origin=${origin}`;

    function poke() {
      const el = ref.current;
      if (!el) return;
      try {
        el.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: "playVideo", args: [] }),
          "*",
        );
        el.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: "mute", args: [] }),
          "*",
        );
      } catch {
        // ignore
      }
    }

    const onLoad = () => poke();
    frame.addEventListener("load", onLoad);
    const id = window.setInterval(poke, 4000);
    const onVis = () => {
      if (document.visibilityState === "visible") poke();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      frame.removeEventListener("load", onLoad);
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="acid-bg" aria-hidden>
      <iframe
        ref={ref}
        title=""
        allow="autoplay; encrypted-media; picture-in-picture"
        tabIndex={-1}
      />
      <div className="acid-bg-chrome" />
    </div>
  );
}
