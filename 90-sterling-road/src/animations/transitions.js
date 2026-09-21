import { easeInOutExpo } from "./variants";

export const revealViewport = {
  once: true,
  amount: 0.2,
};

export const defaultTransition = {
  duration: 0.7,
  ease: easeInOutExpo,
};

export const delayedTransition = {
  duration: 0.8,
  delay: 0.2,
  ease: easeInOutExpo,
};

export const slowTransition = {
  duration: 1.1,
  ease: easeInOutExpo,
};
