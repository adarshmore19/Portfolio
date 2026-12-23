/**
 * Centralized Motion System for the Portfolio.
 * Categories: Typography, Glass Interactions, Section Transitions,
 * Project Interactions, Microinteractions, Scroll-Based Motion.
 */
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

export const TIMING = {
  micro: 0.16,
  ui: 0.28,
  reveal: 0.62,
  cinematic: 0.95,
  frameDraw: 1.15,
};

export const EASING = {
  editorial: [0.22, 1, 0.36, 1],
  mist: [0.16, 1, 0.3, 1],
  sharp: [0.2, 0, 0, 1],
  exit: [0.4, 0, 1, 1],
};

/**
 * SVG border-draw transition matching the GlassEffect.mp4 intro cadence.
 */
export function borderDrawTransition(reduced = false) {
  if (reduced) {
    return { duration: 0.01 };
  }
  return {
    duration: TIMING.frameDraw,
    ease: EASING.mist,
  };
}

export const SPRING = {
  tactile: { type: 'spring', stiffness: 460, damping: 34, mass: 0.8 },
  layout: { type: 'spring', stiffness: 380, damping: 34 },
  gentle: { type: 'spring', stiffness: 220, damping: 28 },
  scroll: { stiffness: 150, damping: 28, restDelta: 0.001 },
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
};

/**
 * Typography: Masked upward line reveal.
 */
export function maskLineVariants(reduced = false, delay = 0) {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.01 } },
    };
  }
  return {
    hidden: { y: '108%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: TIMING.cinematic,
        ease: EASING.editorial,
        delay,
      },
    },
  };
}

/**
 * Typography: Controlled staggered word reveal with subtle letter-spacing settle.
 */
export function wordRevealVariants(reduced = false, idx = 0) {
  if (reduced) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }
  return {
    hidden: { opacity: 0, y: '65%', letterSpacing: '0.02em' },
    visible: {
      opacity: 1,
      y: '0%',
      letterSpacing: '-0.02em',
      transition: {
        duration: TIMING.reveal,
        ease: EASING.editorial,
        delay: idx * 0.045,
      },
    },
  };
}

/**
 * Section & Block Reveal: Restrained transform + opacity entrance.
 */
export function fadeUpVariants(reduced = false, distance = 14, delay = 0) {
  if (reduced) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.01 } },
    };
  }
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: TIMING.reveal,
        ease: EASING.editorial,
        delay,
      },
    },
  };
}

/**
 * Staggered container orchestrator.
 */
export function staggerContainerVariants(staggerChildren = 0.06, delayChildren = 0) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

/**
 * Panel transition for architecture tabs, showcase toggles, and inspect cards.
 */
export function panelVariants(reduced = false, yOffset = 8) {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.01 } },
      exit: { opacity: 0, transition: { duration: 0.01 } },
    };
  }
  return {
    initial: { opacity: 0, y: yOffset },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: TIMING.ui, ease: EASING.editorial },
    },
    exit: {
      opacity: 0,
      y: -yOffset,
      transition: { duration: TIMING.micro, ease: EASING.exit },
    },
  };
}

/**
 * Modal / Command Palette dialog shell variants.
 */
export function dialogVariants(reduced = false, yOffset = 12) {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.01 } },
      exit: { opacity: 0, transition: { duration: 0.01 } },
    };
  }
  return {
    initial: { opacity: 0, scale: 0.985, y: yOffset },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: TIMING.ui, ease: EASING.editorial },
    },
    exit: {
      opacity: 0,
      scale: 0.985,
      y: yOffset * 0.75,
      transition: { duration: TIMING.micro, ease: EASING.exit },
    },
  };
}

/**
 * Backdrop fade variants.
 */
export function backdropVariants(reduced = false) {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: reduced ? 0.01 : TIMING.ui } },
    exit: { opacity: 0, transition: { duration: reduced ? 0.01 : TIMING.micro } },
  };
}

/**
 * Tactile press/hover feedback props for interactive buttons.
 */
export function tactileProps(reduced = false) {
  if (reduced) return {};
  return {
    whileHover: { y: -1 },
    whileTap: { scale: 0.985, y: 0 },
    transition: SPRING.tactile,
  };
}

/**
 * Subtle pointer-responsive 3D glass tilt hook (zero React re-renders).
 */
export function usePrismaticTilt(reduced = false, maxDeg = 3.5) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING.gentle);
  const sy = useSpring(py, SPRING.gentle);

  const rotateY = useTransform(sx, [0, 1], reduced ? [0, 0] : [-maxDeg, maxDeg]);
  const rotateX = useTransform(sy, [0, 1], reduced ? [0, 0] : [maxDeg, -maxDeg]);

  const onPointerMove = (e) => {
    if (reduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return { rotateX, rotateY, onPointerMove, onPointerLeave };
}
