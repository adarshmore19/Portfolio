import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { projectTechExperience } from '../data/projects';
import SectionHeader from './ui/SectionHeader';
import { sound } from '../utils/audio';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE } from '../utils/motion';

/**
 * Engineering Experience & Technology:
 * Minimal hairline timeline ledger mapping projects to verified technologies
 * without duplicating Featured Project descriptions.
 */
export default function Experience() {
  const reduced = useReducedMotion();
  const [activeTech, setActiveTech] = useState(null);

  const uniqueTechs = useMemo(() => {
    const counts = new Map();
    projectTechExperience.forEach((entry) => {
      entry.technologies.forEach((tech) => {
        counts.set(tech, (counts.get(tech) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .filter(([, count]) => count > 1)
      .map(([name]) => name);
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 border-t border-[var(--fg-line)]"
    >
      <SectionHeader
        tag="// 02. Engineering Experience & Technology"
        title="Technology Across Builds"
        accentWord="Across"
        headingId="experience-heading"
        subtitle="Chronological project-to-technology mapping across repositories—periods, ownership scope, and shared production stacks."
      />

      {/* Shared Stack Filter Strip */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <span className="font-mono text-[11px] text-[var(--fg-dim)] mr-1">
          Trace stack:
        </span>
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setActiveTech(null);
          }}
          className={`px-3 py-1 rounded-full font-mono text-[11px] border transition-colors ${
            activeTech === null
              ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] font-medium'
              : 'border-[var(--fg-line)] bg-[rgba(14,23,34,0.4)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
          }`}
        >
          All ({projectTechExperience.length})
        </button>
        {uniqueTechs.map((tech) => {
          const isSelected = activeTech === tech;
          return (
            <button
              key={tech}
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTech(isSelected ? null : tech);
              }}
              className={`px-3 py-1 rounded-full font-mono text-[11px] border transition-colors ${
                isSelected
                  ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] text-[var(--fg)] font-medium'
                  : 'border-[var(--fg-line)] bg-[rgba(14,23,34,0.4)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              {tech}
            </button>
          );
        })}
      </div>

      {/* Minimal Timeline Ledger (no boxed card grid) */}
      <motion.div
        variants={staggerContainerVariants(0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="relative pl-5 sm:pl-7 border-l border-[var(--fg-line-strong)] divide-y divide-[var(--fg-line)]"
      >
        {projectTechExperience.map((entry) => {
          const matchesFilter = !activeTech || entry.technologies.includes(activeTech);
          return (
            <motion.article
              key={entry.id}
              variants={fadeUpVariants(reduced, 14)}
              className={`group relative py-6 first:pt-2 last:pb-2 grid gap-4 md:grid-cols-12 md:items-center transition-opacity duration-200 ${
                matchesFilter ? 'opacity-100' : 'opacity-35'
              }`}
            >
              {/* Timeline Node Marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-7 group-first:top-3 h-2.5 w-2.5 rounded-full border border-[var(--bg)]"
                style={{ backgroundColor: entry.accent }}
              />

              {/* Left: Period & Category */}
              <div className="md:col-span-3 space-y-1 font-mono">
                <span className="text-xs text-[var(--fg)] block">{entry.period}</span>
                <span
                  className="text-[10.5px] uppercase tracking-wider block"
                  style={{ color: entry.accent }}
                >
                  {entry.category}
                </span>
              </div>

              {/* Middle: Project Title & Ownership */}
              <div className="md:col-span-4 space-y-0.5">
                <h3 className="font-sans text-xl font-light tracking-tight text-[var(--fg)]">
                  {entry.project}
                </h3>
                <p className="font-mono text-[11px] text-[var(--fg-dim)]">
                  {entry.ownership}
                </p>
              </div>

              {/* Right: Interactive Tech Pills */}
              <div className="md:col-span-5 flex flex-wrap gap-1.5">
                {entry.technologies.map((tech) => {
                  const isHighlighted = activeTech === tech;
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => {
                        sound.playHover();
                        setActiveTech(isHighlighted ? null : tech);
                      }}
                      className={`font-mono text-[10.5px] px-2.5 py-1 rounded-full border transition-colors ${
                        isHighlighted
                          ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] text-[var(--fg)] font-medium'
                          : 'border-[var(--fg-line)] bg-[rgba(14,23,34,0.45)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg-line-strong)]'
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
