import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX, FiVolume2, FiVolumeX, FiCommand } from 'react-icons/fi';
import { sound } from '../utils/audio';
import { useSoundContext } from '../context/SoundContext';
import { personalInfo } from '../data/projects';
import { SPRING, TIMING, EASING, tactileProps } from '../utils/motion';
import logoImg from '../assets/logo.jpg';

const navItems = [
  { label: 'Projects', href: '#work', id: 'work' },
  { label: 'Dead Signal', href: '#dead-signal', id: 'dead-signal' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Capabilities', href: '#skills', id: 'skills' },
  { label: 'Recognition', href: '#recognition', id: 'recognition' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

/**
 * Scroll-activated Floating Glass Navigation.
 * Appears smoothly once the visitor scrolls past the Hero Glass Frame.
 */
export default function Navbar({ onOpenPalette }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('work');
  const { muted, toggleSound } = useSoundContext();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const show = latest > 520;
    if (show !== visible) {
      setVisible(show);
      if (!show) setMobileMenuOpen(false);
    }
  });

  useEffect(() => {
    const sectionIds = ['top', 'work', 'dead-signal', 'experience', 'skills', 'recognition', 'education', 'contact'];
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveSection(id);
              }
            });
          },
          { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
        );
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleLinkClick = (href) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
          transition={{ duration: reduced ? 0.01 : TIMING.ui, ease: EASING.editorial }}
          className="fixed top-3 inset-x-0 z-50 mx-auto max-w-[1320px] px-4 sm:px-6"
        >
          <div className="rounded-2xl glass-dark px-4 py-2 sm:px-5 flex items-center justify-between gap-3">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#top');
              }}
              className="group flex items-center gap-2.5 select-none text-[var(--fg)] rounded-lg shrink-0"
            >
              <div className="h-7 w-7 overflow-hidden rounded-lg border border-[var(--fg-line-strong)] bg-[var(--bg-elevated)]">
                <img src={logoImg} alt="AM" className="h-full w-full object-cover" />
              </div>
              <span className="font-sans text-sm font-medium tracking-tight text-[var(--fg)] group-hover:text-[var(--accent-cyan)] transition-colors">
                Adarsh More
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-0.5 font-sans text-xs" aria-label="Main Navigation">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.href)}
                    className={`relative px-3 py-1.5 rounded-full transition-colors ${
                      isActive
                        ? 'text-[var(--fg)] font-medium'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-bg"
                        transition={SPRING.layout}
                        className="absolute inset-0 rounded-full bg-[rgba(226,236,245,0.09)] border border-[var(--fg-line)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenPalette?.();
                }}
                {...tactileProps(reduced)}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.45)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg-line-strong)] transition-colors font-mono text-xs"
                title="Open Command Palette (Ctrl+K or ⌘K)"
                aria-label="Open command palette"
              >
                <FiCommand size={12} className="text-[var(--accent-cyan)]" />
                <span className="text-[11px]">⌘K</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => toggleSound()}
                {...tactileProps(reduced)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.45)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg-line-strong)] transition-colors"
                title={muted ? 'Enable subtle UI audio cues' : 'Mute UI audio cues'}
                aria-label="Toggle interface sound"
                aria-pressed={!muted}
              >
                {muted ? <FiVolumeX size={13} /> : <FiVolume2 size={13} className="text-[var(--accent-cyan)]" />}
              </motion.button>

              <motion.button
                type="button"
                onClick={() => handleLinkClick('#contact')}
                {...tactileProps(reduced)}
                className="hidden xl:inline-flex items-center justify-center rounded-full bg-[var(--fg)] px-3.5 py-1.5 font-sans text-xs font-medium text-[var(--bg)] hover:bg-white shadow-[var(--shadow-sm)] transition-colors"
              >
                Get in Touch
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(!mobileMenuOpen);
                }}
                className="lg:hidden p-2 rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.45)] text-[var(--fg)]"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, height: 0 }}
                transition={{ duration: reduced ? 0.01 : TIMING.ui, ease: EASING.editorial }}
                className="mt-2 overflow-hidden rounded-2xl glass-modal px-5 py-4 lg:hidden space-y-4"
              >
                <div className="grid gap-1 sm:grid-cols-2">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLinkClick(item.href)}
                      className="w-full text-left py-2 px-2.5 rounded-lg font-sans text-sm text-[var(--fg)] hover:bg-[rgba(226,236,245,0.08)] hover:text-[var(--accent-cyan)] transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPalette?.();
                  }}
                  className="w-full text-left py-2 px-2.5 rounded-lg font-mono text-xs text-[var(--accent-cyan)] flex items-center gap-2 hover:bg-[var(--accent-cyan-soft)]"
                >
                  <FiCommand size={14} /> Open Command Palette (⌘K)
                </button>

                <div className="pt-3 border-t border-[var(--fg-line)] flex items-center justify-between font-mono text-xs text-[var(--fg-muted)]">
                  <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[var(--fg)]">
                    <FiGithub size={13} /> github
                  </a>
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[var(--fg)]">
                    <FiLinkedin size={13} /> linkedin
                  </a>
                  <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-[var(--fg)]">
                    <FiMail size={13} /> email
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
