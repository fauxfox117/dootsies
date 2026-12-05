"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

import Preloader from "@/components/Preloader/Preloader";
import Copy from "@/components/Copy/Copy";
import NavBar from "@/components/NavBar/NavBar";

import "./home.css";

const HERO_IMAGES = [
  "/home/home-1.jpg",
  "/home/home-2.jpg",
  "/home/home-3.jpg",
  "/home/home-5.jpg",
];
const HERO_SLIDE_INTERVAL_MS = 5000;

const COUNTDOWN_ENABLED = true;
// Noon in Greenville, SC (Eastern Standard Time) on December 16, 2026.
const LAUNCH_TIME = Date.parse("2026-12-16T12:00:00-05:00");

function formatCountdown(remainingMs) {
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days}d ${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
}
export default function Home() {
  const [preloaderDelay, setPreloaderDelay] = useState(9999);

  const [activeSlide, setActiveSlide] = useState(0);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalId = window.setInterval(
      () => setActiveSlide((index) => (index + 1) % HERO_IMAGES.length),
      HERO_SLIDE_INTERVAL_MS,
    );
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const update = () => setCountdown(Math.max(0, LAUNCH_TIME - Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const handlePreloaderEnter = useCallback(() => {
    setPreloaderDelay(0.2);
  }, []);

  return (
    <>
      <NavBar />
      <Preloader onEnter={handlePreloaderEnter} />

      <section className="hero">
        <div className="hero-img">
          {HERO_IMAGES.map((src, index) => {
            const previousSlide =
              (activeSlide - 1 + HERO_IMAGES.length) % HERO_IMAGES.length;
            const state =
              index === activeSlide
                ? "is-active"
                : index === previousSlide
                  ? "is-previous"
                  : "is-waiting";

            return (
              <div key={src} className={`hero-slide ${state}`}>
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="max(100vw, 150vh)"
                  priority={index === 0}
                />
              </div>
            );
          })}
        </div>

        <div className="container">
          <div className="hero-logo-wrap">
            <Image
              src="/Dootsies.png"
              alt="Dootsie's"
              className="hero-logo"
              width={2733}
              height={1108}
              priority
              style={{
                opacity: 0,
                animation: `heroLogoFadeIn 0.9s ease forwards`,
                animationDelay: `${preloaderDelay}s`,
              }}
            />
            {COUNTDOWN_ENABLED && countdown > 0 && (
              <p className="hero-countdown mono">
                Opening in {formatCountdown(countdown)}
              </p>
            )}
          </div>

          <div className="section-footer">
            <Copy
              type="lines"
              animateOnScroll={false}
              delay={preloaderDelay + 0.25}
            >
              <p className="sm">A taste of Italy in West Greenville</p>
            </Copy>
          </div>
        </div>
      </section>
    </>
  );
}
