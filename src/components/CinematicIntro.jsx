import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence, animate, useReducedMotion } from 'framer-motion';
import { borderDrawTransition, EASING, TIMING } from '../utils/motion';

export const INTRO_STORAGE_KEY = 'portfolio_intro_seen';

/**
 * Recreates the GlassEffect.mp4 entry sequence:
 * 1. Background atmosphere appears immediately.
 * 2. Viewport-locked SVG rounded border draws from top-center.
 * 3. Bottom-left lightweight tabular percentage runs 0% -> 100%.
 * 4. Border settles cleanly into the Hero glass frame and reveals content.
 */
export default function CinematicIntro({ active, onComplete }) {
  const reduced = useReducedMotion();
  const [percent, setPercent] = useState(0);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      finishIntro();
      return;
    }

    let completeTimer;
    const controls = animate(0, 100, {
      duration: TIMING.frameDraw,
      ease: EASING.mist,
      onUpdate: (latest) => setPercent(Math.round(latest)),
      onComplete: () => {
        completeTimer = window.setTimeout(finishIntro, 180);
      },
    });

    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        controls.stop();
        if (completeTimer) window.clearTimeout(completeTimer);
        finishIntro();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      controls.stop();
      if (completeTimer) window.clearTimeout(completeTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [active, reduced, finishIntro]);

  return (
    <AnimatePresence>
      {active && !reduced && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: EASING.editorial } }}
          onClick={finishIntro}
          aria-label="Portfolio introduction sequence"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 cursor-pointer select-none"
        >
          <span role="status" className="sr-only">
            Loading portfolio interface. Press Escape or activate Skip Intro to continue immediately.
          </span>

          {/* Viewport-locked SVG frame container guaranteeing full visibility on all screens */}
          <div className="relative w-full max-w-[1320px] h-[calc(100svh-2rem)] sm:h-[calc(100svh-3rem)] rounded-[24px] sm:rounded-[28px]">
            {/* Gentle translucent veil settling as counter finishes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: percent > 85 ? 0.55 : 0.12 }}
              transition={{ duration: 0.45, ease: EASING.editorial }}
              className="absolute inset-0 rounded-[24px] sm:rounded-[28px] bg-[rgba(12,21,31,0.18)] backdrop-blur-[3.5px]"
            />

            {/* SVG Border Draw starting from top-center, echoing GlassEffect.mp4 */}
            <svg
              viewBox="0 0 1320 820"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full overflow-visible pointer-events-none"
              aria-hidden="true"
            >
              <motion.path
                d="M 660 1.5 H 1290 A 28.5 28.5 0 0 1 1318.5 30 V 790 A 28.5 28.5 0 0 1 1290 818.5 H 30 A 28.5 28.5 0 0 1 1.5 790 V 30 A 28.5 28.5 0 0 1 30 1.5 H 660"
                fill="none"
                stroke="rgba(235, 243, 250, 0.52)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0.04, opacity: 0.7 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={borderDrawTransition(reduced)}
              />
            </svg>

            {/* Bottom-left lightweight percentage readout */}
            <div aria-hidden="true" className="absolute bottom-7 left-7 sm:bottom-11 sm:left-12 flex items-baseline gap-3">
              <span className="font-sans font-extralight text-5xl sm:text-7xl tracking-tight text-[var(--fg)]/85 tabular-nums leading-none">
                {percent}%
              </span>
            </div>

            {/* Subtle top-right skip control */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                finishIntro();
              }}
              className="absolute top-6 right-6 sm:top-8 sm:right-9 rounded-full border border-[var(--fg-line-strong)] bg-[rgba(9,15,23,0.55)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg)]/45 transition-colors backdrop-blur-md"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
