"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


import { useHiringAnnouncement } from "@/context/HiringAnnouncementContext";

import Preloader, { isInitialLoad } from "@/components/Preloader/Preloader";
import Copy from "@/components/Copy/Copy";
import NavBar from "@/components/NavBar/NavBar";

import "./home.css";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_IMAGE_COUNT = 6;

export default function Home() {
  const buttonText = "Careers";
  const registerText = "Register here";
  const aboutSectionRef = useRef(null);
  const isInitialPageLoad = useRef(isInitialLoad).current;
  const openHiringAnnouncement = useHiringAnnouncement();
  const [preloaderDelay, setPreloaderDelay] = useState(
    isInitialPageLoad ? 9999 : 0,
  );

  const handlePreloaderEnter = () => {
    if (isInitialPageLoad) setPreloaderDelay(0.2);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const aboutImages = gsap.utils.toArray(".about-img");

      /* scale each about image in and out as it scrolls through the viewport */
      aboutImages.forEach((image) => {
        const imageScaleTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: image,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        imageScaleTimeline
          .fromTo(image, { scale: 0.5 }, { scale: 1.25, ease: "none" })
          .to(image, { scale: 0.5, ease: "none" });
      });

      /* fade out the about header as the image gallery scrolls away */
      gsap.to(".about-header h3", {
        opacity: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".about-imgs",
          start: "bottom bottom",
          end: "bottom 30%",
          scrub: true,
        },
      });
    }, aboutSectionRef);

    return () => ctx.revert();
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
              animationDelay: `${isInitialPageLoad ? preloaderDelay : 0.85}s`,
            }}
          />

          <div className="section-footer">
            <Copy
              type="lines"
              animateOnScroll={false}
              delay={isInitialPageLoad ? preloaderDelay + 0.15 : 1.1}
            ></Copy>
            <Copy
              type="lines"
              animateOnScroll={false}
              delay={isInitialPageLoad ? preloaderDelay + 0.25 : 1.2}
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
