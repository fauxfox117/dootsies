"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

import Preloader from "@/components/Preloader/Preloader";
import Copy from "@/components/Copy/Copy";
import NavBar from "@/components/NavBar/NavBar";

import "./home.css";

const HERO_IMAGES = [
  "/home/hero.jpg",
  "/about/sticky-card-6.jpg",
  "/about/sticky-card-4.jpg",
  "/about/sticky-card-3.jpg",
  "/home/image-banner.jpg",
  "/menu/menu-home.jpg",
];
const HERO_SLIDE_INTERVAL_MS = 5000;

export default function Home() {
  const [preloaderDelay, setPreloaderDelay] = useState(9999);

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalId = window.setInterval(
      () => setActiveSlide((index) => (index + 1) % HERO_IMAGES.length),
      HERO_SLIDE_INTERVAL_MS,
    );
    return () => window.clearInterval(intervalId);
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
                  sizes="100vw"
                  priority={index === 0}
                />
              </div>
            );
          })}
        </div>

        <div className="container">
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

          <div className="section-footer">
            <Copy
              type="lines"
              animateOnScroll={false}
              delay={preloaderDelay + 0.25}
            >
              <p className="sm">Greenville, SC</p>
            </Copy>
          </div>
        </div>
      </section>
    </>
  );
}
