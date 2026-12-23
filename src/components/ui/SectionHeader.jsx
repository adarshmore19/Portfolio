import { motion, useReducedMotion } from 'framer-motion';
import { wordRevealVariants, fadeUpVariants, VIEWPORT_ONCE, TIMING, EASING } from '../../utils/motion';

/**
 * Shared Section Header with lightweight editorial typography and SVG hairline draw.
 */
export default function SectionHeader({
  tag,
  title,
  accentWord,
  subtitle,
  headingId,
  rightSlot,
}) {
  const reduced = useReducedMotion();
  const words = title.split(' ');

  return (
    <div className="mb-12 space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <motion.div
            variants={fadeUpVariants(reduced, 10)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="section-tag mb-2.5"
          >
            <span>{tag}</span>
          </motion.div>

          <h2
            id={headingId}
            className="font-sans text-3xl sm:text-5xl font-light tracking-[-0.025em] leading-[1.06] text-[var(--fg)] flex flex-wrap gap-x-2.5"
          >
            {words.map((word, idx) => {
              const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
              return (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
                  <motion.span
                    variants={wordRevealVariants(reduced, idx)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    className={`inline-block ${isAccent ? 'text-[var(--fg-frost)]' : ''}`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h2>

          {subtitle && (
            <motion.p
              variants={fadeUpVariants(reduced, 10, 0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="font-sans font-light text-sm sm:text-base text-[var(--fg-muted)] mt-2.5 max-w-2xl leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>

      {/* Animated SVG Atmospheric Hairline */}
      <svg
        viewBox="0 0 1000 4"
        preserveAspectRatio="none"
        className="w-full h-[1px] block overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`rule-${headingId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.65" />
            <stop offset="45%" stopColor="var(--fg-line-strong)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--fg-line)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <motion.line
          x1="0"
          y1="2"
          x2="1000"
          y2="2"
          stroke={`url(#rule-${headingId})`}
          strokeWidth="1.5"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: reduced ? 0.01 : TIMING.cinematic, ease: EASING.editorial }}
        />
      </svg>
    </div>
  );
}
