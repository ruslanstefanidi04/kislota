"use client";

import { useEffect, useState } from "react";

const KEY = "kislota-intro";

export function AcidIntro({ brand }: { brand: string }) {
  const [phase, setPhase] = useState<"wait" | "in" | "out" | "off">("wait");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("off");
      return;
    }
    try {
      if (sessionStorage.getItem(KEY)) {
        setPhase("off");
        return;
      }
    } catch {
      // private mode
    }
    setPhase("in");
    const out = window.setTimeout(() => setPhase("out"), 2100);
    const done = window.setTimeout(() => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        // ignore
      }
      setPhase("off");
    }, 2900);
    return () => {
      window.clearTimeout(out);
      window.clearTimeout(done);
    };
  }, []);

  if (phase === "wait" || phase === "off") return null;

  function skip() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // ignore
    }
    setPhase("off");
  }

  return (
    <div
      className={`acid-intro${phase === "out" ? " is-out" : ""}`}
      role="presentation"
      onClick={skip}
    >
      <div className="acid-intro-flash acid-intro-flash-a" aria-hidden />
      <div className="acid-intro-flash acid-intro-flash-b" aria-hidden />
      <div className="acid-intro-bars" aria-hidden>
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="acid-intro-brand" aria-hidden>
        <span>{brand}</span>
        <span>{brand}</span>
        <span>{brand}</span>
      </p>
      <div className="acid-intro-scan" aria-hidden />
    </div>
  );
}
