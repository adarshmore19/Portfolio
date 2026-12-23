import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiArrowDownRight, FiLayers } from 'react-icons/fi';
import { capabilityGroups, projects } from '../data/projects';
import SectionHeader from './ui/SectionHeader';
import { sound } from '../utils/audio';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE, TIMING, EASING } from '../utils/motion';

export default function Skills() {
  const reduced = useReducedMotion();
  const defaultTech = capabilityGroups[0].technologies[0];
  const [selectedTech, setSelectedTech] = useState(defaultTech);

  const linkedProjects = projects.filter((p) =>
    selectedTech.projects?.includes(p.id)
  );

  const jumpToProject = (projectId) => {
    sound.playClick();
    const el = document.getElementById(`project-${projectId}`);
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    } else {
      document.getElementById('work')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-24 border-t border-[var(--fg-line)]"
    >
      <SectionHeader
        tag="// 03. Technical Capabilities"
        title="Capabilities & Project Graph"
        accentWord="Graph"
        headingId="skills-heading"
        subtitle="Select or hover any capability below to trace how it connects to verified repository implementations."
      />

      {/* Focused Dark-Frosted Interactive Trace Panel */}
      <motion.div
        variants={fadeUpVariants(reduced, 12)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mb-10 rounded-2xl glass-dark p-5 sm:p-6"
      >
        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-cyan)]">
              <FiLayers size={12} />
              <span>Active Capability Trace</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTech.name}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
                transition={{ duration: reduced ? 0.01 : TIMING.micro }}
              >
                <h3 className="font-mono text-sm sm:text-base font-medium text-[var(--fg)]">
                  {selectedTech.name}
                </h3>
                <p className="font-sans font-light text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed mt-0.5">
                  {selectedTech.role}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden lg:flex lg:col-span-2 items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 120 36" className="w-full h-9 overflow-visible">
              <defs>
                <linearGradient id="skills-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent-secondary)" />
                  <stop offset="100%" stopColor="var(--accent-cyan)" />
                </linearGradient>
              </defs>
              <motion.path
                key={selectedTech.name}
                d="M 4 18 C 42 18, 78 18, 114 18"
                fill="none"
                stroke="url(#skills-flow-grad)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                initial={reduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: reduced ? 0.01 : TIMING.ui, ease: EASING.editorial }}
              />
              <circle cx="4" cy="18" r="2.5" fill="var(--accent-secondary)" />
              <polygon points="116,18 109,14 109,22" fill="var(--accent-cyan)" />
            </svg>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-dim)] block">
              Connected Systems ({linkedProjects.length})
            </span>
            <div className="flex flex-wrap gap-2">
              {linkedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => jumpToProject(proj.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan-soft)] px-3 py-1 font-mono text-xs text-[var(--fg)] hover:border-[var(--accent-cyan)] transition-colors"
                >
                  <span>{proj.title}</span>
                  <FiArrowDownRight size={12} className="text-[var(--accent-cyan)]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hairline-Divided Capability Index (selective glass, no 4 identical cards) */}
      <motion.div
        variants={staggerContainerVariants(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid gap-x-10 gap-y-10 md:grid-cols-2"
      >
        {capabilityGroups.map((group) => (
          <motion.div
            key={group.code}
            variants={fadeUpVariants(reduced, 16)}
            className="pt-4 border-t border-[var(--fg-line-strong)] space-y-4"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-sans text-lg font-light tracking-tight text-[var(--fg)]">
                {group.domain}
              </h3>
              <span className="font-mono text-[10px] text-[var(--accent-cyan)]">
                {group.code}
              </span>
            </div>

            <p className="font-sans font-light text-xs text-[var(--fg-dim)] leading-relaxed">
              {group.summary}
            </p>

            <div className="divide-y divide-[var(--fg-line)] border-t border-[var(--fg-line)]">
              {group.technologies.map((t) => {
                const isSelected = selectedTech.name === t.name;
                const isRelatedProjectOverlap = t.projects?.some((pid) =>
                  selectedTech.projects?.includes(pid)
                );
                return (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setSelectedTech(t);
                    }}
                    onMouseEnter={() => setSelectedTech(t)}
                    onFocus={() => setSelectedTech(t)}
                    aria-pressed={isSelected}
                    className={`w-full text-left py-3 px-3 -mx-1 rounded-xl border text-xs font-sans space-y-1 transition-colors ${
                      isSelected
                        ? 'bg-[rgba(110,196,216,0.09)] border-[var(--accent-cyan)]/40'
                        : isRelatedProjectOverlap
                          ? 'bg-[rgba(14,23,34,0.38)] border-[var(--fg-line)]'
                          : 'border-transparent opacity-80 hover:opacity-100 hover:bg-[rgba(14,23,34,0.28)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono font-medium text-[11.5px] ${isSelected ? 'text-[var(--accent-cyan)]' : 'text-[var(--fg)]'}`}>
                        {t.name}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--fg-dim)]">
                        {t.projects?.length || 0} {t.projects?.length === 1 ? 'repo' : 'repos'}
                      </span>
                    </div>
                    <div className="text-[var(--fg-muted)] font-light text-[11.5px] leading-relaxed">
                      {t.role}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
