"use client";

export { AnimatePresence, motion } from 'framer-motion';

export const prefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: prefersReducedMotion() ? 0 : 0.2 },
};

export const slideUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
  transition: { duration: prefersReducedMotion() ? 0 : 0.25, ease: [0, 0, 0.2, 1] },
};

export const slideDown = {
  initial: { opacity: 0, y: -12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: prefersReducedMotion() ? 0 : 0.25, ease: [0, 0, 0.2, 1] },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
  transition: { duration: prefersReducedMotion() ? 0 : 0.2 },
};

export const buttonTap = {
  whileTap: prefersReducedMotion() ? {} : { scale: 0.98 },
  transition: { duration: 0.1 },
};

export const modalOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: prefersReducedMotion() ? 0 : 0.2 },
};

export const modalContent = {
  initial: { opacity: 0, scale: 0.96, y: 8 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.96, y: 8 },
  transition: { duration: prefersReducedMotion() ? 0 : 0.25, ease: [0, 0, 0.2, 1] },
};

export const toastMotion = {
  initial: { opacity: 0, x: 24, scale: 0.96 },
  animate: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: 24, scale: 0.96 },
  transition: { duration: prefersReducedMotion() ? 0 : 0.25 },
};
