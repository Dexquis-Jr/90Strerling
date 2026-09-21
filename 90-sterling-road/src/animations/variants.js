export const easeInOutExpo = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 48,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: easeInOutExpo,
    },
  },
};

export const fadeUpDelayed = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.18,
      ease: easeInOutExpo,
    },
  },
};

export const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easeInOutExpo,
    },
  },
};

export const fadeRight = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easeInOutExpo,
    },
  },
};

export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: easeInOutExpo,
    },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeInOutExpo,
    },
  },
};

export const blurReveal = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: easeInOutExpo,
    },
  },
};

export const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.08,
    clipPath: "inset(16% 0% 16% 0%)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 1.1,
      ease: easeInOutExpo,
    },
  },
};

export const hoverCard = {
  rest: {
    y: 0,
    scale: 1,
  },
  hover: {
    y: -8,
    scale: 1.02,
    transition: {
      duration: 0.25,
      ease: easeInOutExpo,
    },
  },
};

export const hoverButton = {
  rest: {
    x: 0,
  },
  hover: {
    x: 5,
    transition: {
      duration: 0.2,
      ease: easeInOutExpo,
    },
  },
};

export const carouselSlide = {
  hidden: {
    opacity: 0,
    x: 72,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: easeInOutExpo,
    },
  },
  exit: {
    opacity: 0,
    x: -72,
    transition: {
      duration: 0.45,
      ease: easeInOutExpo,
    },
  },
};

export const parallaxImage = {
  hidden: {
    scale: 1,
    y: 0,
  },
  visible: {
    scale: 1.04,
    y: -12,
    transition: {
      duration: 1.1,
      ease: easeInOutExpo,
    },
  },
};

export const alternateSlide = {
  hidden: {
    opacity: 0,
    x: -50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: easeInOutExpo,
    },
  },
};
