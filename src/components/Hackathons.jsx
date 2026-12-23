import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { sound } from '../utils/audio';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE, TIMING, EASING } from '../utils/motion';

const SIH_ENTRIES = [
  {
    id: 'sih-2025',
    index: '01',
    year: '2025',
    title: 'Smart India Hackathon 2025',
    result: 'Internal Round Finalist',
    accent: 'var(--accent-secondary)',
  },
  {
    id: 'sih-2026',
    index: '02',
    year: '2026',
    title: 'Smart India Hackathon 2026',
    result: 'Internal Round Finalist',
    accent: 'var(--accent-cyan)',
  },
];

const OTHER_RECOGNITIONS = [
  {
    id: 'seva-first',
    index: '03',
    title: 'Seva First Innovation Challenge',
    result: 'State-Level Finalist',
    accent: 'var(--accent-cyan)',
  },
  {
    id: 'codeastra-2026',
    index: '05',
    title: 'CodeAstra India 2026',
    result: 'Finalist',
    accent: 'var(--accent-secondary)',
  },
  {
    id: 'adaptics',
    index: '06',
    title: 'Adaptics Open Innovation',
    result: 'Finalist',
    accent: 'var(--accent-highlight)',
  },
];

export default function Hackathons() {
  const reduced = useReducedMotion();
  const [activeSih, setActiveSih] = useState('sih-2026');
  const catalystRankPct = (83 / 1000) * 100;

  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="py-16 sm:py-24 border-t border-[var(--fg-line)]"
    >
      <SectionHeader
        tag="// 04. Hackathons & Recognition"
        title="Competitive Engineering Standing"
        accentWord="Standing"
        headingId="recognition-heading"
        rightSlot={
          <span className="font-mono text-xs text-[var(--fg-dim)]">
            06 Verified Competition Outcomes
          </span>
        }
      />

      <motion.div
        variants={staggerContainerVariants(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="space-y-10"
      >
        {/* Top Experimental Editorial Row: Giant Numerical Catalyst + Connected SIH */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Catalyst by MnM — Large Lightweight Numerical Centerpiece */}
          <motion.div
            variants={fadeUpVariants(reduced, 16)}
            className="lg:col-span-5 rounded-2xl glass-dark p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cyan)]">
                04 · Ranked Cohort Standing
              </span>
              <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[var(--status-active-bg)] text-[var(--status-active)] border border-[var(--status-active)]/20">
                Top 8.3%
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-sans font-extralight text-6xl sm:text-7xl tracking-[-0.04em] leading-none text-[var(--fg)] tabular-nums">
                  83rd
                </span>
                <span className="font-mono text-sm text-[var(--fg-dim)]">
                  / 1,000
                </span>
              </div>
              <h3 className="font-sans text-xl font-light text-[var(--fg)] mt-3">
                Catalyst by MnM
              </h3>
              <p className="font-mono text-xs text-[var(--accent-cyan)] mt-0.5">
                83rd out of 1,000 participants
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[var(--fg-line)]">
              <div className="flex items-center justify-between font-mono text-[10px] text-[var(--fg-dim)]">
                <span>Rank 1</span>
                <span className="text-[var(--fg)]">Position 83</span>
                <span>1,000</span>
              </div>

              <div
                className="relative h-2.5 w-full rounded-full bg-[rgba(8,13,20,0.6)] border border-[var(--fg-line)] overflow-hidden"
                role="img"
                aria-label="Rank 83 out of 1,000 participants scale visualization"
              >
                <motion.div
                  initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: reduced ? 0.01 : TIMING.cinematic, ease: EASING.editorial }}
                  style={{
                    width: `${catalystRankPct}%`,
                    originX: 0,
                    background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-highlight))',
                  }}
                  className="h-full min-w-[6px] rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Connected SIH 2025 <-> 2026 Editorial Track */}
          <motion.div
            variants={fadeUpVariants(reduced, 16, 0.06)}
            className="lg:col-span-7 border-t border-b border-[var(--fg-line)] py-6 sm:py-8 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cyan)]">
                Consecutive Editions · 2025 — 2026
              </span>
              <span className="font-mono text-[10px] text-[var(--fg-dim)]">
                01 &amp; 02 · Smart India Hackathon
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-11 sm:items-center">
              <button
                type="button"
                aria-pressed={activeSih === 'sih-2025'}
                onClick={() => {
                  sound.playHover();
                  setActiveSih('sih-2025');
                }}
                onMouseEnter={() => setActiveSih('sih-2025')}
                className={`sm:col-span-5 text-left rounded-2xl p-5 border transition-colors ${
                  activeSih === 'sih-2025'
                    ? 'glass-dark border-[var(--accent-secondary)]/60'
                    : 'bg-[rgba(14,23,34,0.34)] border-[var(--fg-line)] hover:border-[var(--fg-line-strong)]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] mb-2">
                  <span className="text-[var(--accent-secondary)]">01 / {SIH_ENTRIES[0].year}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                </div>
                <span className="block font-sans text-lg font-light text-[var(--fg)] leading-snug">
                  {SIH_ENTRIES[0].title}
                </span>
                <span className="block font-mono text-xs text-[var(--accent-secondary)] mt-2">
                  {SIH_ENTRIES[0].result}
                </span>
              </button>

              <div className="sm:col-span-1 flex items-center justify-center py-1 sm:py-0" aria-hidden="true">
                <svg viewBox="0 0 48 24" className="hidden sm:block w-full h-6 overflow-visible">
                  <motion.line
                    x1="2"
                    y1="12"
                    x2="46"
                    y2="12"
                    stroke="var(--accent-cyan)"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: reduced ? 0.01 : TIMING.reveal, ease: EASING.editorial }}
                  />
                  <circle cx="4" cy="12" r="2.5" fill="var(--accent-secondary)" />
                  <circle cx="44" cy="12" r="2.5" fill="var(--accent-cyan)" />
                </svg>

                <div className="sm:hidden h-6 w-[1.5px] bg-[var(--fg-line-strong)]" />
              </div>

              <button
                type="button"
                aria-pressed={activeSih === 'sih-2026'}
                onClick={() => {
                  sound.playHover();
                  setActiveSih('sih-2026');
                }}
                onMouseEnter={() => setActiveSih('sih-2026')}
                className={`sm:col-span-5 text-left rounded-2xl p-5 border transition-colors ${
                  activeSih === 'sih-2026'
                    ? 'glass-dark border-[var(--accent-cyan)]/60'
                    : 'bg-[rgba(14,23,34,0.34)] border-[var(--fg-line)] hover:border-[var(--fg-line-strong)]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] mb-2">
                  <span className="text-[var(--accent-cyan)]">02 / {SIH_ENTRIES[1].year}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" />
                </div>
                <span className="block font-sans text-lg font-light text-[var(--fg)] leading-snug">
                  {SIH_ENTRIES[1].title}
                </span>
                <span className="block font-mono text-xs text-[var(--accent-cyan)] mt-2">
                  {SIH_ENTRIES[1].result}
                </span>
              </button>
            </div>

            <p className="font-sans font-light text-xs text-[var(--fg-dim)]">
              Back-to-back internal round finalist qualifications across 2025 and 2026 editions.
            </p>
          </motion.div>
        </div>

        {/* Bottom 3 Verified Outcomes as Editorial Columns */}
        <div className="grid gap-6 md:grid-cols-3 pt-2">
          {OTHER_RECOGNITIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              variants={fadeUpVariants(reduced, 14, idx * 0.05)}
              className="pt-5 border-t border-[var(--fg-line)] flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px]" style={{ color: item.accent }}>
                  {item.index}
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="font-sans text-lg font-light text-[var(--fg)] leading-snug">
                  {item.title}
                </h3>
                <p className="font-mono text-xs mt-1.5" style={{ color: item.accent }}>
                  {item.result}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
