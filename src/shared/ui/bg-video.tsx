"use client";

import { useEffect, useRef } from "react";

export function BgVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;

    const play = () => {
      void el.play().catch(() => {
        // autoplay can fail until a gesture; mute retry
        el.muted = true;
        void el.play().catch(() => undefined);
      });
    };

    play();
    const onVis = () => {
      if (document.visibilityState === "visible") play();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <div className="acid-bg" aria-hidden>
      <video
        ref={ref}
        className="acid-bg-video"
        src="/bg/like-a-pen.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        controls={false}
      />
      <div className="acid-bg-chrome" />
    </div>
  );
}
