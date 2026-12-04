import Image from "next/image";

import Marquee from "@/components/Marquee/Marquee";
import StickyCards from "@/components/StickyCards/StickyCards";
// import Chefs from "@/components/Chefs/Chefs";
import CTA from "@/components/CTA/CTA";

import "./about.css";

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-intro">
          <p className="mono">Dootsie&apos;s Story</p>
          <h1>Defined by balance and restraint</h1>
        </div>
        <div className="about-hero-image">
          <Image
            src="/about/sticky-card-3.jpg"
            alt="A team working in the kitchen"
            fill
            sizes="100vw"
            priority
          />
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <p className="mono">Our approach</p>
          <h2>Considered in every detail</h2>
          <div className="about-story-copy">
            <p>
              Dootsie&apos;s is an exercise in quiet composition, where space,
              light, and material come together with deliberate restraint.
            </p>
            <p>
              In the same spirit, the menu follows a measured approach, guided
              by balance, clarity, and precision. Each element is considered,
              each plate composed to feel complete yet effortless.
            </p>
          </div>
        </div>
        <div className="about-story-image">
          <Image
            src="/about/about-1.jpg"
            alt="A table set with food and drinks"
            fill
            sizes="(max-width: 800px) 100vw, 45vw"
          />
        </div>
      </section>

      <div className="about-feature-image">
        <Image
          src="/about/about-2.jpg"
          alt="Guests gathered in a dining room"
          fill
          sizes="(max-width: 800px) 100vw, 45vw"
        />
      </div>

      <Marquee />
      <StickyCards />
      {/* <Chefs /> */}
      <CTA />
    </>
  );
}
