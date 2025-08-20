// Animation duration constants
export const ANIMATION_DURATION = {
  FAST: 0.3,
  NORMAL: 0.5,
  SLOW: 1.0,
  VERY_SLOW: 1.5,
};

// Animation delays
export const ANIMATION_DELAY = {
  NONE: 0,
  SHORT: 0.5,
  MEDIUM: 1.0,
  LONG: 1.2,
  VERY_LONG: 1.5,
};

// Common animation variants
export const fadeInUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.NORMAL,
      delay,
    },
  },
});

export const fadeInLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_DURATION.NORMAL,
      delay,
    },
  },
});

export const fadeInRight = (delay = 0) => ({
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_DURATION.NORMAL,
      delay,
    },
  },
});

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};
