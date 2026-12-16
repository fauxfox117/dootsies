"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";

import Preloader from "@/components/Preloader/Preloader";
import Copy from "@/components/Copy/Copy";
import NavBar from "@/components/NavBar/NavBar";

import "./home.css";

const HERO_IMAGES = [
  { src: "/home/home-1.jpg", portrait: "/home/home-1-portrait.webp" },
  { src: "/home/home-2.jpg", portrait: "/home/home-2-portrait.webp" },
  { src: "/home/home-3.jpg", portrait: "/home/home-3-portrait.webp" },
  { src: "/home/home-5.jpg", portrait: "/home/home-5-portrait.webp" },
];
const HERO_SLIDE_INTERVAL_MS = 5000;
const HERO_PRELOAD_DELAY_MS = 2500;

const COUNTDOWN_ENABLED = true;
// Noon in Greenville, SC (Eastern Standard Time) on December 16, 2026.
const LAUNCH_TIME = Date.parse("2026-12-16T14:00:00-05:00");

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

  const [{ activeSlide, previousSlide }, setSlide] = useState({
    activeSlide: 0,
    previousSlide: HERO_IMAGES.length - 1,
  });
  const [preparedSlides, setPreparedSlides] = useState([0]);
  const loadedSlides = useRef(new Set());
  const failedSlides = useRef(new Set());
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalId = window.setInterval(() => {
      setSlide((slide) => {
        let nextSlide = (slide.activeSlide + 1) % HERO_IMAGES.length;
        while (
          nextSlide !== slide.activeSlide &&
          failedSlides.current.has(nextSlide)
        ) {
          nextSlide = (nextSlide + 1) % HERO_IMAGES.length;
        }
        return nextSlide !== slide.activeSlide &&
          loadedSlides.current.has(nextSlide)
          ? { activeSlide: nextSlide, previousSlide: slide.activeSlide }
          : slide;
      });
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeoutId = window.setTimeout(() => {
      const nextSlide = (activeSlide + 1) % HERO_IMAGES.length;
      setPreparedSlides((slides) =>
        slides.includes(nextSlide) ? slides : [...slides, nextSlide],
      );
    }, HERO_PRELOAD_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, [activeSlide]);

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
          {HERO_IMAGES.map(({ src, portrait }, index) => {
            const state =
              index === activeSlide
                ? "is-active"
                : index === previousSlide
                  ? "is-previous"
                  : "is-waiting";
            const { props: imageProps } = getImageProps({
              src,
              alt: "",
              fill: true,
              sizes: "max(100vw, 150vh)",
              loading: "eager",
              fetchPriority: index === 0 ? "high" : "low",
            });

            return (
              <div key={src} className={`hero-slide ${state}`}>
                {preparedSlides.includes(index) && (
                  <picture>
                    <source
                      media="(max-width: 768px) and (max-aspect-ratio: 9/16)"
                      type="image/webp"
                      srcSet={portrait}
                    />
                    <img
                      {...imageProps}
                      onLoad={() => {
                        loadedSlides.current.add(index);
                        failedSlides.current.delete(index);
                      }}
                      onError={() => {
                        console.error(`Failed to load slideshow image: ${src}`);
                        loadedSlides.current.delete(index);
                        failedSlides.current.add(index);
                        if (
                          window.matchMedia("(prefers-reduced-motion: reduce)")
                            .matches
                        )
                          return;
                        const nextSlide = (index + 1) % HERO_IMAGES.length;
                        setPreparedSlides((slides) =>
                          slides.includes(nextSlide)
                            ? slides
                            : [...slides, nextSlide],
                        );
                      }}
                    />
                  </picture>
                )}
              </div>
            );
          })}
        </div>

        <div className="container">
          <div className="hero-logo-wrap">
            <Image
              src="/dootsies-logo.png"
              alt="Dootsie's"
              className="hero-logo"
              width={2733}
              height={1108}
              priority
              sizes="(max-width: 768px) 150vw, (max-width: 1412px) 85vw, 1200px"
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
