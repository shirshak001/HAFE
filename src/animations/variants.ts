import type { Variants } from 'framer-motion';

/* ─── Expo easing curve used throughout ─── */
const expoOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ─── Fade Variants ─── */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: expoOut },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: expoOut },
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: expoOut },
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: expoOut },
  },
};

/* ─── Scale & Blur ─── */
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: expoOut },
  },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: expoOut },
  },
};

/* ─── Rotate Straighten ─── */
export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: 2, y: 30 },
  visible: {
    opacity: 1,
    rotate: 0,
    y: 0,
    transition: { duration: 0.8, ease: expoOut },
  },
};

/* ─── Mask Reveal ─── */
export const maskReveal: Variants = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  visible: {
    clipPath: 'inset(0 0 0 0)',
    transition: { duration: 1, ease: expoOut },
  },
};

/* ─── Stagger Containers ─── */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: expoOut },
  },
};

export const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

/* ─── Letter / Line Reveal ─── */
export const letterReveal: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.03,
      duration: 0.5,
      ease: expoOut,
    },
  }),
};

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: expoOut,
    },
  }),
};

/* ─── Slide Variants (for overlays / modals) ─── */
export const slideInFromBottom: Variants = {
  hidden: { y: '100%' },
  visible: {
    y: 0,
    transition: { duration: 0.6, ease: expoOut },
  },
  exit: {
    y: '100%',
    transition: { duration: 0.4, ease: expoOut },
  },
};

export const slideInFromRight: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.6, ease: expoOut },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.4, ease: expoOut },
  },
};

/* ─── Pop / Spring ─── */
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 20 },
  },
};

/* ─── Card Hover ─── */
export const cardHover = {
  rest: {
    y: 0,
    boxShadow: '0 4px 20px rgba(92, 61, 46, 0.06)',
    transition: { duration: 0.3, ease: expoOut },
  },
  hover: {
    y: -10,
    boxShadow: '0 20px 60px rgba(92, 61, 46, 0.12)',
    transition: { duration: 0.3, ease: expoOut },
  },
};
