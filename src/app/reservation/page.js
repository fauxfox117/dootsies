"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Copy from "@/components/Copy/Copy";
import Button from "@/components/Button/Button";

import "./reservation.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOBILE_BREAKPOINT = 1000;

//

export default function Reservation() {
  const heroSectionRef = useRef(null);
  const infoSectionRef = useRef(null);
  const heroButtonRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const [rebuildKey, setRebuildKey] = useState(0);

  /* track breakpoint changes */
  useEffect(() => {
    const handleResize = () =>
      setIsDesktop(window.innerWidth >= MOBILE_BREAKPOINT);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* rebuild after view transition settles */
  useEffect(() => {
    const handleTransitionComplete = () => setRebuildKey((prev) => prev + 1);
    window.addEventListener("viewTransitionComplete", handleTransitionComplete);
    return () =>
      window.removeEventListener(
        "viewTransitionComplete",
        handleTransitionComplete,
      );
  }, []);

  /* hero button entrance animation */
  useEffect(() => {
    const buttonWrapper = heroButtonRef.current;
    if (!buttonWrapper) return;

    gsap.fromTo(
      buttonWrapper,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        delay: 1.55,
        ease: "power3.out",
      },
    );
  }, []);

  useGSAP(
    () => {
      const infoSection = infoSectionRef.current;
      if (!infoSection) return;

      infoSection.classList.remove("reservation-info-mobile");

      if (window.__viewTransitioning) return;

      if (!isDesktop) {
        infoSection.classList.add("reservation-info-mobile");
        return;
      }
    },
    {
      scope: infoSectionRef,
      dependencies: [isDesktop, rebuildKey],
      revertOnUpdate: true,
    },
  );

  return (
    <>
      <section className="reservation-hero" ref={heroSectionRef}>
        <div className="container">
          <Copy type="words" animateOnScroll={false} delay={0.85}>
            <h2>Get your sweet cheeks over here</h2>
          </Copy>

          <Copy type="lines" animateOnScroll={false} delay={1.35}>
            <p className="lg">
              Reserve your place for an evening of attentive service, thoughtful
              plates, and an atmosphere made to linger in.
            </p>
          </Copy>
          <Copy type="lines" animateOnScroll={false} delay={1.35}>
            <p className="lg">
              <br />
              For larger parties or special requests, please contact us directly
              through email at{" "}
              <a href="mailto:reservations@dootsies.com">
                reservations@dootsies.com
              </a>
            </p>
          </Copy>

          <div className="reservation-hero-button" ref={heroButtonRef}>
            <Button
              href="https://resy.com/cities/greenville-sc/venues/dootsies"
              target="_blank"
              rel="noopener noreferrer"
            >
              Reserve Your Evening
            </Button>
          </div>

          <Copy type="lines" animateOnScroll={false} delay={1.65}>
            <a href="tel:864-329-4762">
              <p className="mono"> &quot;864-329-4762&quot; </p>
            </a>
          </Copy>
        </div>
      </section>
    </>
  );
}
