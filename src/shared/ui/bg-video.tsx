"use client";

import { useEffect, useRef } from "react";

const BG_VIDEO = "bcCQw4iv7uM";

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: Record<string, unknown>,
      ) => { destroy: () => void; mute: () => void; playVideo: () => void };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function BgVideo() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    let cancelled = false;

    function mountPlayer() {
      if (cancelled || !hostRef.current || !window.YT?.Player) return;
      playerRef.current?.destroy();
      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: BG_VIDEO,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          playlist: BG_VIDEO,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          cc_load_policy: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event: { target: { mute: () => void; playVideo: () => void } }) => {
            event.target.mute();
            event.target.playVideo();
          },
          onStateChange: (event: {
            data: number;
            target: { playVideo: () => void };
          }) => {
            if (event.data === 0) event.target.playVideo();
          },
        } as Record<string, unknown>,
      });
    }

    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      mountPlayer();
    };

    if (window.YT?.Player) {
      mountPlayer();
    } else if (!document.getElementById("yt-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }

    return () => {
      cancelled = true;
      window.onYouTubeIframeAPIReady = prev;
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, []);

  return (
    <div className="acid-bg" aria-hidden>
      <img
        className="acid-bg-poster"
        src={`https://i.ytimg.com/vi/${BG_VIDEO}/hqdefault.jpg`}
        alt=""
      />
      <div className="acid-bg-player" ref={hostRef} />
      <div className="acid-bg-chrome" />
    </div>
  );
}
