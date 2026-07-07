"use client";

import gsap from "gsap";

let gsapInitialized = false;

export function initGsap() {
  if (typeof window === "undefined" || gsapInitialized) return;
  gsapInitialized = true;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    gsap.globalTimeline.timeScale(0);
  }
}

export function fadeElement(element, options = {}) {
  if (!element) return;
  initGsap();
  const { duration = 0.3, opacity = 1, from = 0 } = options;
  return gsap.fromTo(element, { opacity: from }, { opacity, duration });
}

export function scrollReveal(elements, options = {}) {
  if (!elements || typeof window === "undefined") return;
  initGsap();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const { stagger = 0.08, y = 24 } = options;
  return gsap.from(elements, {
    opacity: 0,
    y,
    duration: 0.5,
    stagger,
    ease: "power2.out",
  });
}

export { gsap };
