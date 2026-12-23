import { useReducedMotion } from 'framer-motion';
import { sound } from '../utils/audio';
import { personalInfo } from '../data/projects';

export default function Footer() {
  const reduced = useReducedMotion();
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--fg-line)] bg-[rgba(8,13,20,0.62)] backdrop-blur-md text-[var(--fg-muted)] py-10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono text-xs">
        <div>
          <span className="font-sans font-medium text-[var(--fg)] text-sm block">
            Adarsh More
          </span>
          <span className="text-[var(--fg-dim)] text-[11px]">
            © {new Date().getFullYear()} · Software Engineer &amp; Systems Builder
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-[var(--fg-muted)]">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="hover:text-[var(--accent-cyan)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="hover:text-[var(--accent-cyan)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            onClick={() => sound.playClick()}
            className="hover:text-[var(--accent-cyan)] transition-colors"
          >
            Email
          </a>
          <span className="text-[var(--fg-dim)]">·</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[var(--accent-cyan)] hover:underline flex items-center gap-1"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
