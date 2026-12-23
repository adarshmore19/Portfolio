import { motion, useReducedMotion } from 'framer-motion';
import { FiPlay, FiMaximize2, FiCompass, FiTerminal, FiShield } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import { fadeUpVariants, VIEWPORT_ONCE, tactileProps } from '../../utils/motion';

interface DeadSignalPreviewProps {
  onLaunch: () => void;
}

export default function DeadSignalPreview({ onLaunch }: DeadSignalPreviewProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="dead-signal"
      aria-labelledby="dead-signal-heading"
      className="py-16 sm:py-24 border-t border-[var(--fg-line)]"
    >
      <SectionHeader
        tag="// Interactive Episode"
        title="Dead Signal: The Last Transmission"
        accentWord="Transmission"
        headingId="dead-signal-heading"
        subtitle="A 5–8 minute isometric 2.5D pixel-art mystery set in Meridian, 2050—built with Phaser 3 and TypeScript."
        rightSlot={
          <span className="font-mono text-xs text-[var(--fg-dim)]">
            Lazy-Loaded Phaser 3 Engine
          </span>
        }
      />

      <motion.div
        variants={fadeUpVariants(reduced, 16)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center"
      >
        {/* Left: Lightweight Isometric Diorama Preview (zero Phaser initialization upfront) */}
        <div className="lg:col-span-7 min-w-0">
          <div className="group relative rounded-2xl glass-dark overflow-hidden">
            <img
              src="./games/dead-signal/backgrounds/preview.png"
              alt="Isometric pixel-art preview of Arun's house and terminal in Dead Signal: The Last Transmission"
              loading="lazy"
              className="w-full aspect-video object-cover [image-rendering:pixelated] transition-transform duration-500 group-hover:scale-[1.02]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(8,13,20,0.82)] via-transparent to-[rgba(8,13,20,0.2)]"
            />

            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-[11px] text-[var(--fg-muted)]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)] mr-2" />
                THE HOLLOWS // SECTOR 04 · 3 AREAS · 3 ENDINGS
              </div>

              <motion.button
                type="button"
                onClick={onLaunch}
                {...tactileProps(reduced)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-4 py-2 font-sans text-xs font-medium text-[var(--bg)] hover:bg-white shadow-[var(--shadow-sm)] transition-colors"
              >
                <FiPlay size={12} />
                <span>Play Episode</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Right: Narrative Premise, Investigation Pillars & Controls */}
        <div className="lg:col-span-5 space-y-6 min-w-0">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-[var(--accent-cyan)]">
              <span>PROTAGONIST: KAI</span>
              <span className="text-[var(--fg-dim)]">/</span>
              <span className="text-[var(--fg-muted)]">YEAR 2050</span>
            </div>

            <p className="font-sans font-light text-sm sm:text-[15px] text-[var(--fg-muted)] leading-relaxed">
              Years after autonomous agents shattered global cryptographic trust, 18-year-old Kai returns to his late grandfather Arun’s untouched home in <span className="text-[var(--fg)] font-normal">The Hollows</span>—and finds an old terminal receiving an impossible signal.
            </p>
          </div>

          <div className="space-y-3 border-t border-[var(--fg-line)] pt-4">
            <div className="flex items-start gap-3">
              <FiCompass className="mt-0.5 text-[var(--accent-cyan)] shrink-0" size={14} />
              <div className="text-xs text-[var(--fg-muted)] leading-relaxed">
                <span className="font-mono text-[var(--fg)] block">Free Isometric Exploration</span>
                Explore Arun’s House, The Hollows Streets, and Forgotten Relay #07 with 8-directional movement and depth sorting.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiTerminal className="mt-0.5 text-[var(--accent-cyan)] shrink-0" size={14} />
              <div className="text-xs text-[var(--fg-muted)] leading-relaxed">
                <span className="font-mono text-[var(--fg)] block">Multi-Approach Investigation</span>
                Combine Physical clues, Technical signal traces, and Social testimony—backed by Journal, Inventory, and localStorage saves.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiShield className="mt-0.5 text-[var(--accent-cyan)] shrink-0" size={14} />
              <div className="text-xs text-[var(--fg-muted)] leading-relaxed">
                <span className="font-mono text-[var(--fg)] block">Consequential Choice</span>
                Decide the fate of the last transmission across three distinct endings: Preserve, Transmit, or Destroy.
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--fg-line)] flex flex-wrap items-center justify-between gap-4">
            <motion.button
              type="button"
              onClick={onLaunch}
              {...tactileProps(reduced)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 font-sans text-xs font-medium text-[var(--bg)] hover:bg-white shadow-[var(--shadow-sm)] transition-colors"
            >
              <FiMaximize2 size={13} />
              <span>Launch Full-Screen Episode</span>
            </motion.button>

            <span className="font-mono text-[10.5px] text-[var(--fg-dim)]">
              WASD / Arrows · E · I · J · Touch Supported
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
