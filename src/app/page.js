"use client";

import { useCallback, useState } from "react";
import Image from "next/image";


import { useHiringAnnouncement } from "@/context/HiringAnnouncementContext";

import Preloader from "@/components/Preloader/Preloader";
import Copy from "@/components/Copy/Copy";
import NavBar from "@/components/NavBar/NavBar";

import "./home.css";

export default function Home() {
  const buttonText = "Careers";
  const registerText = "Register here";
  const openHiringAnnouncement = useHiringAnnouncement();
  const [preloaderDelay, setPreloaderDelay] = useState(9999);

  const handlePreloaderEnter = useCallback(() => {
    setPreloaderDelay(0.2);
  }, []);

  return (
    <>
      <NavBar />
      <Preloader onEnter={handlePreloaderEnter} />

      <section className="hero">
        <div className="hero-img">
          <Image src="/home/hero.jpg" alt="" fill sizes="100vw" priority />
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

      
      {/* <Testimonials /> */}
      {/* <CTA /> */}
    </>
  );
}
