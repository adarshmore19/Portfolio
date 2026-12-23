import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiX, FiGithub, FiExternalLink, FiCheck, FiLayers, FiCpu } from 'react-icons/fi';
import { sound } from '../utils/audio';
import { backdropVariants, dialogVariants, tactileProps } from '../utils/motion';
import ProjectShowcase from './projects/ProjectShowcase';

export default function ProjectModal({ project, onClose }) {
  const reduced = useReducedMotion();
  const modalRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!project) return;

    sound.playWarp();
    const previousFocusedElement = document.activeElement;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      modalRef.current?.focus();
    }, 40);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (previousFocusedElement && typeof previousFocusedElement.focus === 'function') {
        previousFocusedElement.focus();
      }
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.16 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          aria-describedby="modal-project-desc"
        >
          <motion.div
            variants={backdropVariants(reduced)}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="absolute inset-0 bg-[#080D14]/82 backdrop-blur-lg"
          />

          <motion.div
            ref={modalRef}
            tabIndex={-1}
            data-lenis-prevent
            variants={dialogVariants(reduced, 14)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl glass-modal text-[var(--fg)] focus:outline-none"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--fg-line)] bg-[rgba(8,13,20,0.88)] backdrop-blur-md px-6 py-4">
              <div className="space-y-0.5 min-w-0 pr-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[var(--accent-cyan)] font-medium">
                    {project.categoryLabel}
                  </span>
                  <span className="text-[var(--fg-dim)] font-mono text-xs">/</span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                      project.status === 'Active'
                        ? 'bg-[var(--status-active-bg)] text-[var(--status-active)]'
                        : 'bg-[var(--status-completed-bg)] text-[var(--status-completed)]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h2 id="modal-project-title" className="font-sans text-xl sm:text-2xl font-light tracking-tight text-[var(--fg)] truncate">
                  {project.title}
                </h2>
              </div>

              <motion.button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                {...tactileProps(reduced)}
                className="flex h-8 w-8 items-center justify-center rounded-full glass-subtle text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg-line-strong)] transition-colors shrink-0"
                aria-label="Close modal dialog"
              >
                <FiX size={16} />
              </motion.button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="overflow-hidden rounded-xl border border-[var(--fg-line)]">
                <ProjectShowcase project={project} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <FiCpu className="text-[var(--accent-cyan)]" size={14} />
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-dim)] font-medium">
                    Engineering Overview &amp; Problem Solved
                  </h3>
                </div>
                <p id="modal-project-desc" className="font-sans font-light text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]">
                  {project.longDescription}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-3 border-t border-[var(--fg-line)] pt-4">
                  <div className="flex items-center gap-2">
                    <FiLayers className="text-[var(--accent-secondary)]" size={14} />
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-dim)] font-medium">
                      System Architecture &amp; Key Implementations
                    </h3>
                  </div>
                  <ul className="space-y-2 font-sans text-xs sm:text-sm text-[var(--fg-muted)]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[rgba(14,23,34,0.5)] border border-[var(--fg-line)]">
                        <FiCheck className="mt-0.5 text-[var(--accent-cyan)] shrink-0" size={14} />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4 border-t border-[var(--fg-line)] pt-4">
                <div className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-dim)] font-medium">
                    Technologies &amp; Frameworks
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span key={item} className="tech-badge">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {project.metrics && (
                  <div className="space-y-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-dim)] font-medium">
                      Verified Scale &amp; Evidence
                    </h3>
                    <div className="p-2.5 rounded-xl bg-[rgba(14,23,34,0.5)] border border-[var(--fg-line)] font-mono text-xs text-[var(--fg)]">
                      {project.metrics}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[var(--fg-line)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-4 py-2 font-mono text-xs font-medium text-[var(--bg)] hover:bg-white shadow-[var(--shadow-sm)] transition-colors"
                    >
                      <FiGithub size={14} />
                      <span>View Repository</span>
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-2 rounded-full glass-subtle px-4 py-2 font-mono text-xs font-medium text-[var(--fg)] hover:border-[var(--accent-cyan)] transition-colors"
                    >
                      <FiExternalLink size={14} className="text-[var(--accent-cyan)]" />
                      <span>Live Deployment</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onClose();
                  }}
                  className="font-mono text-xs text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
