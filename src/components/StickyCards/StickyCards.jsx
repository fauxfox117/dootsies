"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./StickyCards.css";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_BREAKPOINT = 1000;

const CARDS = [
  {
    title: "Joe Cash",
    description:
      "Chef Joe Cash trained in elite kitchens, including Per Se, Noma, and Major Food Group's Torrisi and The Pool. In 2021 he returned to Greenville and opened Scoundrel, which earned Esquire and James Beard recognition, plus a MICHELIN star in 2025.",
    image: "/chefs/joe2.jpg",
  },
  {
    title: "Colin McCormick",
    description: "Brief bio about Chef Colin McCormick",
    image: "/chefs/colin.jpg",
  },
  {
    title: "Rob Yates",
    description:
      "Robert Yates, a Carlsbad, CA native raised on SoCal surf, skate, and Mexican food, trained in classic French and Spanish technique. He rose to Sous Chef at Scoundrel under Joe Cash and now leads Dootsies as Chef de Cuisine. Off duty, he runs trails, fishes, and smokes BBQ.",
    image: "/chefs/rob.jpg",
  },
  {
    title: "Tony Keely",
    description: "Brief bio about Tony",
    image: "/about/sticky-card-6.jpg",
  },
  {
    title: "Sammy Mancebeo",
    description: "Brief bio about Sammy Mancebeo",
    image: "/about/sticky-card-6.jpg",
  },
  {
    title: "Anne",
    description: "Brief bio about Anne",
    image: "/about/sticky-card-6.jpg",
  },
  {
    title: "Jess Gomez",
    description: "Brief bio about Jess Gomez",
    image: "/about/sticky-card-3.jpg",
  },
  {
    title: "Angelika Wroolie",
    description: "Brief bio about Angelika Wroolie",
    image: "/about/sticky-card-4.jpg",
  },
];

const StickyCards = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx;
    const section = sectionRef.current;

    const buildScrollAnimation = () => {
      if (ctx) ctx.revert();

      const cardElements = section.querySelectorAll(".sticky-card");
      cardElements.forEach((card) => gsap.set(card, { clearProps: "all" }));

      if (window.innerWidth < MOBILE_BREAKPOINT) {
        section.classList.add("sticky-cards-mobile");
        return;
      }

      section.classList.remove("sticky-cards-mobile");

      requestAnimationFrame(() => {
        ctx = gsap.context(() => {
          const cards = gsap.utils.toArray(".sticky-card");
          const totalCards = cards.length;

          const lastLeftColumnIndex =
            totalCards % 2 === 0 ? totalCards - 2 : totalCards - 1;
          const lastRightColumnIndex =
            totalCards % 2 === 0 ? totalCards - 1 : totalCards - 2;

          cards.forEach((card, index) => {
            const isLastInColumn =
              index === lastLeftColumnIndex || index === lastRightColumnIndex;
            if (isLastInColumn) return;

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: card,
                  start: "bottom top",
                  end: "+=100%",
                  scrub: true,
                },
              })
              .to(card, {
                yPercent: -100,
                ease: "none",
              });
          });

          ScrollTrigger.refresh();
        }, sectionRef);
      });
    };

    let wasMobile = window.innerWidth < MOBILE_BREAKPOINT;
    buildScrollAnimation();

    const handleResize = () => {
      const isMobile = window.innerWidth < MOBILE_BREAKPOINT;
      if (isMobile !== wasMobile) {
        wasMobile = isMobile;
        buildScrollAnimation();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className="sticky-cards" ref={sectionRef}>
      {CARDS.map((card, index) => (
        <div className="sticky-card" key={index}>
          <div className="sticky-card-img">
            <img src={card.image} alt={card.title} />
          </div>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </div>
      ))}
    </div>
  );
};

export default StickyCards;
