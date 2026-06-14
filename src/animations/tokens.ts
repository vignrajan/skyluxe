// src/animations/tokens.ts
// All Framer Motion animation variants for the Skyluxe design system

import type { Variants, Transition } from 'framer-motion'

/* ─── Transition Curves ───────────────────────────────────────────────── */
export const transitions = {
  smooth: {
    duration: 0.6,
    ease: [0.25, 0.46, 0.45, 0.94],
  } as Transition,

  cinematic: {
    duration: 1.2,
    ease: [0.16, 1, 0.3, 1],
  } as Transition,

  snappy: {
    duration: 0.3,
    ease: [0.4, 0, 0.2, 1],
  } as Transition,

  spring: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
  } as Transition,

  springGentle: {
    type: 'spring',
    stiffness: 150,
    damping: 20,
  } as Transition,
} as const

/* ─── Fade Variants ───────────────────────────────────────────────────── */
export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: transitions.cinematic,
  },
  exit: { opacity: 0, y: -20, transition: transitions.snappy },
}

export const fadeInDown: Variants = {
  initial: { opacity: 0, y: -30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: transitions.cinematic,
  },
  exit: { opacity: 0, y: 20, transition: transitions.snappy },
}

export const fadeInLeft: Variants = {
  initial: { opacity: 0, x: -40 },
  animate: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
  exit: { opacity: 0, x: -20, transition: transitions.snappy },
}

export const fadeInRight: Variants = {
  initial: { opacity: 0, x: 40 },
  animate: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
  exit: { opacity: 0, x: 20, transition: transitions.snappy },
}

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: transitions.smooth,
  },
  exit: { opacity: 0, transition: transitions.snappy },
}

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.92 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: transitions.cinematic,
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: transitions.snappy,
  },
}

/* ─── Stagger Containers ──────────────────────────────────────────────── */
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

export const staggerContainerFast: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
}

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
}

/* ─── Glow / Pulse Animations ─────────────────────────────────────────── */
export const glowPulse: Variants = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(255, 45, 120, 0.2)',
      '0 0 60px rgba(255, 45, 120, 0.5)',
      '0 0 20px rgba(255, 45, 120, 0.2)',
    ],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const glowPulsePurple: Variants = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(155, 48, 255, 0.2)',
      '0 0 60px rgba(155, 48, 255, 0.5)',
      '0 0 20px rgba(155, 48, 255, 0.2)',
    ],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const glowPulseGold: Variants = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(201, 168, 76, 0.2)',
      '0 0 40px rgba(201, 168, 76, 0.4)',
      '0 0 20px rgba(201, 168, 76, 0.2)',
    ],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

/* ─── Float / Oscillate ───────────────────────────────────────────────── */
export const floatY: Variants = {
  animate: {
    y: [-8, 8, -8],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const floatYSlow: Variants = {
  animate: {
    y: [-4, 4, -4],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

/* ─── Ken Burns (Background Parallax) ────────────────────────────────── */
export const kenBurns: Variants = {
  initial: { scale: 1 },
  animate: {
    scale: 1.08,
    transition: {
      duration: 10,
      ease: 'linear',
    },
  },
}

/* ─── Shake Error Animation ───────────────────────────────────────────── */
export const shakeError: Variants = {
  animate: {
    x: [0, -12, 12, -10, 10, -6, 6, 0],
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
    },
  },
}

/* ─── Slide Reveal (CTA hover) ────────────────────────────────────────── */
export const slideUpReveal: Variants = {
  initial: { opacity: 0, y: '100%' },
  animate: {
    opacity: 1,
    y: '0%',
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    y: '100%',
    transition: transitions.snappy,
  },
}

/* ─── Lightbox Overlay ────────────────────────────────────────────────── */
export const lightboxOverlay: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
}

export const lightboxContent: Variants = {
  initial: { opacity: 0, scale: 0.88 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: transitions.spring,
  },
  exit: {
    opacity: 0,
    scale: 0.88,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
}

/* ─── Navbar Scroll Transition ────────────────────────────────────────── */
export const navbarVariants: Variants = {
  top: {
    background: 'rgba(0, 0, 0, 0)',
    backdropFilter: 'blur(0px)',
    borderBottomColor: 'rgba(255, 255, 255, 0)',
    transition: transitions.smooth,
  },
  scrolled: {
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(20px)',
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    transition: transitions.smooth,
  },
}

/* ─── Card Hover ──────────────────────────────────────────────────────── */
export const cardHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: transitions.snappy,
  },
}

/* ─── Button Hover Tap ────────────────────────────────────────────────── */
export const buttonHoverTap = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.97 },
  transition: transitions.snappy,
}
