import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiExternalLink, FiFilter } from 'react-icons/fi';
import { projects, personalInfo } from '../data/projects';
import ProjectModal from './ProjectModal';
import ProjectShowcase from './projects/ProjectShowcase';
import SectionHeader from './ui/SectionHeader';
import { sound } from '../utils/audio';
import { VIEWPORT_ONCE, SPRING, tactileProps, TIMING, EASING } from '../utils/motion';

const categories = [
  { id: 'all', label: 'All Systems' },
  { id: 'fullstack', label: 'Full-Stack & Civic' },
  { id: 'ai', label: 'Deterministic NLP' },
  { id: 'systems', label: 'Compilers & OS' },
];

const PROJECT_ACCENTS = {
  'careos-saathi': 'var(--accent-secondary)',
  spastata: 'var(--accent-cyan)',
  minilang: 'var(--accent-highlight)',
  'kernel-lab': 'var(--accent-cyan)',
  prism: 'var(--accent-secondary)',
};

function ProjectCompositionBand({ project, idx, onInspect }) {
  const reduced = useReducedMotion();
  const bandRef = useRef(null);
  const projectAccent = PROJECT_ACCENTS[project.id] || 'var(--accent-cyan)';
  const isFlipped = idx % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [16, -16]);

  return (
    <motion.article
      ref={bandRef}
      id={`project-${project.id}`}
      layout={!reduced}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: reduced ? 0.01 : TIMING.reveal, ease: EASING.editorial }}
      className="group py-10 sm:py-14 border-b border-[var(--fg-line)] last:border-b-0"
    >
      <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center">
        {/* Visual / Interactive Showcase Frame with subtle scroll-linked movement */}
        <motion.div
          style={{ y: visualY }}
          className={`lg:col-span-6 min-w-0 ${isFlipped ? 'lg:order-2' : ''}`}
        >
          <div className="rounded-2xl glass-dark overflow-hidden transition-colors duration-200 group-hover:border-[var(--glass-border-strong)]">
            <ProjectShowcase project={project} compact />
          </div>
        </motion.div>

        {/* Editorial Narrative Column (no boxed card clutter) */}
        <div className={`lg:col-span-6 min-w-0 space-y-5 ${isFlipped ? 'lg:order-1' : ''}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span style={{ color: projectAccent }} className="font-medium">
                0{idx + 1}
              </span>
              <span className="text-[var(--fg-dim)]">/</span>
              <span className="text-[var(--fg-muted)]">{project.categoryLabel}</span>
            </div>

            <span
              className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full border ${
                project.status === 'Active'
                  ? 'bg-[var(--status-active-bg)] text-[var(--status-active)] border-[var(--status-active)]/20'
                  : 'bg-[var(--status-completed-bg)] text-[var(--status-completed)] border-[var(--status-completed)]/20'
              }`}
            >
              {project.status}
            </span>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-sans text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[var(--fg)] group-hover:text-[var(--accent-highlight)] transition-colors">
              {project.title}
            </h3>
            <p className="font-mono text-xs" style={{ color: projectAccent }}>
              {project.tagline}
            </p>
          </div>

          <p className="font-sans font-light text-sm sm:text-[15px] text-[var(--fg-muted)] leading-relaxed">
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="space-y-1.5 border-l border-[var(--fg-line-strong)] pl-4">
              {project.highlights.slice(0, 3).map((h, hIdx) => (
                <li key={hIdx} className="font-sans text-xs text-[var(--fg-muted)] leading-relaxed">
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((t) => (
              <span key={t} className="tech-badge">
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--fg-line)]">
            <div className="flex items-center gap-5">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg)] hover:text-[var(--accent-cyan)] transition-colors"
                >
                  <FiGithub size={13} />
                  <span>GitHub</span>
                </a>
              )}

              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg)] hover:text-[var(--accent-cyan)] transition-colors"
                >
                  <FiExternalLink size={13} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <motion.button
              type="button"
              onClick={() => {
                sound.playClick();
                onInspect(project);
              }}
              {...tactileProps(reduced)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--fg-line-strong)] bg-[rgba(14,23,34,0.45)] px-3.5 py-1.5 font-mono text-xs text-[var(--fg)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors"
            >
              <span>Inspect Architecture</span>
              <span aria-hidden="true">→</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-16 sm:py-24"
    >
      <SectionHeader
        tag="// 01. Featured Systems"
        title="Verified Engineering Work"
        accentWord="Engineering"
        headingId="work-heading"
        subtitle={
          <>
            Selected from public repositories on{' '}
            <span className="font-mono text-xs text-[var(--fg)]">github.com/adarshmore19</span>. Each composition includes interactive architecture or runtime verification.
          </>
        }
        rightSlot={
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--accent-cyan)] transition-colors underline underline-offset-4 decoration-[var(--fg-line)]"
          >
            <span>Browse all repositories</span>
            <FiArrowUpRight size={13} />
          </a>
        }
      />

      {/* Restrained Category Filter Strip */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-5 mb-2 border-b border-[var(--fg-line)]"
        role="tablist"
        aria-label="Filter projects"
      >
        <span className="text-[var(--fg-dim)] text-xs font-mono flex items-center gap-1.5 mr-2 shrink-0">
          <FiFilter size={12} /> Scope:
        </span>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat.id);
              }}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors shrink-0 ${
                isActive
                  ? 'text-[var(--bg)] font-medium'
                  : 'border border-[var(--fg-line)] bg-[rgba(14,23,34,0.4)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={SPRING.layout}
                  className="absolute inset-0 rounded-full bg-[var(--fg)] shadow-[var(--shadow-sm)]"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Alternating Cinematic Editorial Compositions */}
      <div>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <ProjectCompositionBand
              key={project.id}
              project={project}
              idx={idx}
              onInspect={setActiveProject}
            />
          ))}
        </AnimatePresence>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
