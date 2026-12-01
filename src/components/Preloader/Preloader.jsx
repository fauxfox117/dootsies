"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

import "./Preloader.css";

const COUNTDOWN_ENABLED = false;
// Noon in Greenville, SC (Eastern Standard Time) on December 16, 2026.
const LAUNCH_TIME = Date.parse("2026-12-16T12:00:00-05:00");
const EXIT_ANIMATION_MS = 700;

function formatCountdown(remainingMs) {
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days}d ${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
}

export default function Preloader({
  title = "Dootsie's",
  duration = 2600,
  onEnter,
}) {
  const lenis = useLenis();
  const [phase, setPhase] = useState("checking");
  const [remainingMs, setRemainingMs] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const remaining = LAUNCH_TIME - Date.now();

    if (!COUNTDOWN_ENABLED || remaining <= 0) {
      setPhase("done");
      onEnter?.();
      return;
    }

    setRemainingMs(remaining);
    setPhase("countdown");
  }, [onEnter]);

  useEffect(() => {
    if (phase !== "countdown") return;

    const updateCountdown = () => {
      const remaining = LAUNCH_TIME - Date.now();
      if (remaining <= 0) {
        setPhase("loading");
      } else {
        setRemainingMs(remaining);
      }
    };

    const intervalId = window.setInterval(updateCountdown, 1000);
    document.addEventListener("visibilitychange", updateCountdown);
    updateCountdown();

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", updateCountdown);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "countdown" && phase !== "loading") return;

    lenis?.stop();
    document.body.style.overflow = "hidden";

    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [lenis, phase]);

  useEffect(() => {
    if (phase !== "loading") return;

    let frameId;
    const startTime = performance.now();

    const tick = (now) => {
      const percent = Math.round(
        Math.min((now - startTime) / duration, 1) * 100,
      );
      setProgress(percent);

      if (percent >= 100) {
        onEnter?.();
        setPhase("exiting");
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [duration, onEnter, phase]);

  useEffect(() => {
    if (phase !== "exiting") return;

    const timeoutId = window.setTimeout(
      () => setPhase("done"),
      EXIT_ANIMATION_MS,
    );
    return () => window.clearTimeout(timeoutId);
  }, [phase]);

  if (phase === "checking" || phase === "done") return null;

  return (
    <section
      className={`preloader ${phase === "exiting" ? "is-exiting" : ""}`}
      aria-label={
        phase === "countdown" ? "Website launch countdown" : "Website preloader"
      }
    >
      <div className="preloader-inner">
        <div className="preloader-title-wrap">
          <div
            className="preloader-logo preloader-logo-base"
            aria-label={title}
            role="img"
          />
          <div
            className="preloader-logo preloader-logo-fill"
            style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
            aria-hidden="true"
          />
        </div>

        <div className="preloader-action-slot">
          <p className="preloader-loading mono">
            {phase === "countdown"
              ? `Opening in ${formatCountdown(remainingMs)}`
              : `Loading... ${progress}%`}
          </p>
        </div>
      </div>
    </section>
  );
}
