"use client";

import { useTransitionRouter } from "next-view-transitions";

const TRANSITION_DURATION = 1500;
const TRANSITION_EASING = "cubic-bezier(0.87, 0, 0.13, 1)";

function animatePageTransition() {
  /* outgoing page: fade up and out */
  document.documentElement.animate(
    [
      {
        opacity: 1,
        transform: "translateY(0)",
        maskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
        maskSize: "100% 200%",
        maskPosition: "0% 0%",
      },
      {
        opacity: 0.2,
        transform: "translateY(-35%)",
        maskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
        maskSize: "100% 200%",
        maskPosition: "0% 100%",
      },
    ],
    {
      duration: TRANSITION_DURATION,
      easing: TRANSITION_EASING,
      fill: "forwards",
      pseudoElement: "::view-transition-old(root)",
    },
  );

  /* incoming page: clip-reveal from bottom */
  document.documentElement.animate(
    [
      {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        transform: "translateY(25%)",
      },
      {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
        transform: "translateY(0%)",
      },
    ],
    {
      duration: TRANSITION_DURATION,
      easing: TRANSITION_EASING,
      fill: "forwards",
      pseudoElement: "::view-transition-new(root)",
    },
  );
}

export const useViewTransition = () => {
  const router = useTransitionRouter();

  const navigateWithTransition = (href, options = {}) => {
    const currentPath = window.location.pathname;
    if (currentPath === href) return;

    window.__viewTransitioning = true;

    router.push(href, {
      onTransitionReady: animatePageTransition,
      ...options,
    });
  };

  return { navigateWithTransition, router };
};
