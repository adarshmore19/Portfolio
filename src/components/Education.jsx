import { motion, useReducedMotion } from 'framer-motion';
import { educationRecord } from '../data/projects';
import SectionHeader from './ui/SectionHeader';
import { fadeUpVariants, VIEWPORT_ONCE, TIMING, EASING } from '../utils/motion';

export default function Education() {
  const reduced = useReducedMotion();
  const cgpaPct = (8.07 / 10) * 100;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 sm:py-24 border-t border-[var(--fg-line)]"
    >
      <SectionHeader
        tag="// 05. Academic Record"
        title={educationRecord.sectionHeading}
        accentWord="Education"
        headingId="education-heading"
      />

      {/* Minimal Framed Information Panel */}
      <motion.div
        variants={fadeUpVariants(reduced, 16)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="rounded-2xl glass-frame p-6 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span className="px-3 py-0.5 rounded-full border border-[var(--fg-line-strong)] bg-[rgba(8,13,20,0.45)] text-[var(--accent-cyan)]">
              {educationRecord.duration}
            </span>
            <span className="text-[var(--fg-dim)]">·</span>
            <span className="text-[var(--fg-muted)]">Pune, India</span>
          </div>

          <h3 className="font-sans text-2xl sm:text-3xl font-light text-[var(--fg)] tracking-[-0.02em]">
            {educationRecord.degree}
          </h3>

          <p className="font-sans font-light text-base text-[var(--fg-muted)]">
            {educationRecord.institution}
          </p>

          <div className="pt-2 max-w-md space-y-2">
            <div className="flex items-center justify-between font-mono text-[10px] text-[var(--fg-dim)]">
              <span>2024</span>
              <span className="text-[var(--fg-muted)]">Integrated Track</span>
              <span>2030 (Expected)</span>
            </div>
            <div className="h-1 w-full rounded-full bg-[rgba(8,13,20,0.55)] overflow-hidden">
              <motion.div
                initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: reduced ? 0.01 : TIMING.cinematic, ease: EASING.editorial }}
                style={{
                  width: '45%',
                  originX: 0,
                  background: 'linear-gradient(90deg, var(--accent), var(--accent-cyan))',
                }}
                className="h-full rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl glass-dark p-6 space-y-4">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--fg-dim)]">
            <span>Academic Standing</span>
            <span className="text-[var(--accent-cyan)]">CGPA</span>
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="font-sans font-extralight text-5xl text-[var(--fg)] tracking-tight tabular-nums">
              {educationRecord.cgpa.split('/')[0]}
            </span>
            <span className="font-mono text-base text-[var(--fg-dim)]">
              /{educationRecord.cgpa.split('/')[1]}
            </span>
          </div>

          <div
            className="h-1.5 w-full rounded-full bg-[rgba(8,13,20,0.65)] overflow-hidden"
            role="img"
            aria-label="CGPA 8.07 out of 10"
          >
            <motion.div
              initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: reduced ? 0.01 : TIMING.cinematic, ease: EASING.editorial }}
              style={{
                width: `${cgpaPct}%`,
                originX: 0,
                background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-highlight))',
              }}
              className="h-full rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
