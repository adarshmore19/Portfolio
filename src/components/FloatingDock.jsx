import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { FiCommand, FiArrowUp } from 'react-icons/fi';
import { sound } from '../utils/audio';
import { SPRING, TIMING, tactileProps } from '../utils/motion';

export default function FloatingDock({ onOpenPalette }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 520;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
    }
  });

  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={reduced ? { duration: 0.01 } : { ...SPRING.tactile, duration: TIMING.ui }}
          aria-label="Quick Actions"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-1.5 p-1.5 rounded-full glass-dark font-mono text-xs"
        >
          <motion.button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenPalette?.();
            }}
            {...tactileProps(reduced)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[rgba(226,236,245,0.08)] transition-colors"
            title="Open Command Menu (⌘K / Ctrl+K)"
            aria-label="Open command menu"
          >
            <FiCommand size={13} className="text-[var(--accent-cyan)]" />
            <span className="text-[11px] font-medium">⌘K</span>
          </motion.button>

          <span className="h-3.5 w-px bg-[var(--fg-line)]" />

          <motion.button
            type="button"
            onClick={scrollToTop}
            {...tactileProps(reduced)}
            className="flex items-center justify-center h-7 w-7 rounded-full text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--accent-cyan-soft)] transition-colors"
            title="Scroll to Top of Page"
            aria-label="Back to top"
          >
            <FiArrowUp size={13} />
          </motion.button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
