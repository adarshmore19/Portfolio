import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiCommand, FiVolume2, FiVolumeX, FiMenu, FiX, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { sound } from '../utils/audio';
import { useSoundContext } from '../context/SoundContext';
import { personalInfo } from '../data/projects';
import { maskLineVariants, fadeUpVariants, staggerContainerVariants, SPRING, TIMING, EASING, tactileProps } from '../utils/motion';
import ArchitectureInspector from './hero/ArchitectureInspector';
import logoImg from '../assets/logo.jpg';

const HERO_NAV_LINKS = [
  { label: 'Projects', id: 'work' },
  { label: 'Dead Signal', id: 'dead-signal' },
  { label: 'Experience', id: 'experience' },
  { label: 'Capabilities', id: 'skills' },
  { label: 'Recognition', id: 'recognition' },
  { label: 'Education', id: 'education' },
];

export default function Hero({ introReady = true, onOpenPalette }) {
  const reduced = useReducedMotion();
  const heroRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { muted, toggleSound } = useSoundContext();

  const pointerX = useMotionValue(35);
  const pointerY = useMotionValue(28);
  const smoothX = useSpring(pointerX, SPRING.gentle);
  const smoothY = useSpring(pointerY, SPRING.gentle);

  const glassSheen = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(620px circle at ${x}% ${y}%, rgba(216, 228, 238, 0.085), transparent 68%)`
  );

  // Subtle exit drift when scrolling into Projects
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 22]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.85, 1], reduced ? [1, 1, 1] : [1, 0.96, 0.72]);

  const handlePointerMove = (e) => {
    if (reduced || e.pointerType === 'touch' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const scrollToSection = (id) => {
    sound.playClick();
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      onPointerMove={handlePointerMove}
      aria-label="Introduction and System Architecture Inspector"
      className="relative mx-auto max-w-[1320px] px-4 sm:px-6 pt-4 sm:pt-6 pb-10 sm:pb-14"
    >
      {/* Suspended Atmospheric Glass Frame */}
      <motion.div
        style={{ y: frameY, opacity: frameOpacity }}
        initial={reduced ? { opacity: 1 } : { opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduced ? 0.01 : 0.45, ease: EASING.editorial }}
        className="relative rounded-[24px] sm:rounded-[28px] glass-frame min-h-[calc(100svh-2rem)] sm:min-h-[calc(100svh-3rem)] flex flex-col justify-between p-5 sm:p-8 lg:p-10 overflow-hidden"
      >
        {/* Mobile Contrast Scrim over horizontal concrete roofline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 sm:hidden bg-gradient-to-b from-[rgba(8,13,20,0.2)] via-[rgba(8,13,20,0.48)] to-[rgba(8,13,20,0.56)]"
        />

        {/* Subtle Pointer-Responsive Glass Reflection */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-90"
            style={{ background: glassSheen }}
          />
        )}

        {/* Top Integrated Navigation Strip */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduced ? 0.01 : TIMING.reveal, ease: EASING.editorial, delay: introReady ? 0.14 : 0 }}
          className="relative z-20 flex items-center justify-between gap-4"
        >
          {/* Identity */}
          <a
            href="#top"
            onClick={() => sound.playClick()}
            className="group inline-flex items-center gap-2.5 select-none rounded-lg shrink-0"
          >
            <span className="h-7 w-7 overflow-hidden rounded-lg border border-[var(--fg-line-strong)] bg-[var(--bg-secondary)]">
              <img src={logoImg} alt="AM" className="h-full w-full object-cover" />
            </span>
            <span className="font-sans text-sm font-medium tracking-tight text-[var(--fg)] group-hover:text-[var(--accent-cyan)] transition-colors">
              Adarsh More
            </span>
            <span
              className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-[var(--status-active)]"
              title="Available for engineering roles"
              aria-hidden="true"
            />
          </a>

          {/* Minimal Floating Navigation Links + Pill CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <nav className="hidden lg:flex items-center gap-1 mr-2 font-sans text-xs" aria-label="Hero Navigation">
              {HERO_NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="px-3 py-1.5 rounded-full text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[rgba(255,255,255,0.06)] transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <motion.button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenPalette?.();
              }}
              {...tactileProps(reduced)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.38)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg-line-strong)] transition-colors font-mono text-[11px]"
              title="Open Command Palette (Ctrl+K or ⌘K)"
              aria-label="Open command palette"
            >
              <FiCommand size={12} className="text-[var(--accent-cyan)]" />
              <span>⌘K</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => toggleSound()}
              {...tactileProps(reduced)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.38)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg-line-strong)] transition-colors"
              title={muted ? 'Enable subtle UI audio cues' : 'Mute UI audio cues'}
              aria-label="Toggle interface sound"
              aria-pressed={!muted}
            >
              {muted ? <FiVolumeX size={13} /> : <FiVolume2 size={13} className="text-[var(--accent-cyan)]" />}
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollToSection('contact')}
              {...tactileProps(reduced)}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[var(--fg)] px-4 py-1.5 font-sans text-xs font-medium text-[var(--bg)] hover:bg-white transition-colors shadow-[var(--shadow-sm)]"
            >
              Get in Touch
            </motion.button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen((prev) => !prev);
              }}
              className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full border border-[var(--fg-line)] bg-[rgba(8,13,20,0.45)] text-[var(--fg)]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            </button>
          </div>
        </motion.div>

        {/* Mobile / Tablet Inline Glass Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, height: 0 }}
              transition={{ duration: reduced ? 0.01 : TIMING.ui, ease: EASING.editorial }}
              className="relative z-20 mt-3 overflow-hidden rounded-2xl glass-dark p-4 lg:hidden space-y-3"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {[...HERO_NAV_LINKS, { label: 'Contact', id: 'contact' }].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-left py-2 px-3 rounded-lg font-sans text-sm text-[var(--fg)] hover:bg-[rgba(255,255,255,0.06)] transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="pt-2.5 border-t border-[var(--fg-line)] flex items-center justify-between font-mono text-xs text-[var(--fg-muted)]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPalette?.();
                  }}
                  className="flex items-center gap-1.5 text-[var(--accent-cyan)]"
                >
                  <FiCommand size={13} /> Command Menu (⌘K)
                </button>
                <div className="flex items-center gap-3">
                  <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[var(--fg)]">
                    <FiGithub size={14} />
                  </a>
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[var(--fg)]">
                    <FiLinkedin size={14} />
                  </a>
                  <a href={`mailto:${personalInfo.email}`} aria-label="Email" className="hover:text-[var(--fg)]">
                    <FiMail size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Middle-Left: Giant Lightweight Editorial Headline */}
        <div className="relative z-10 my-auto py-8 sm:py-10 lg:py-6">
          <motion.div
            initial="hidden"
            animate={introReady ? 'visible' : 'hidden'}
            variants={staggerContainerVariants(0.08, 0.04)}
            className="max-w-3xl"
          >
            <h1 className="font-sans font-light text-[2.65rem] sm:text-[4rem] lg:text-[4.65rem] xl:text-[5.15rem] tracking-[-0.03em] leading-[0.98] text-[var(--fg)]">
              <span className="block overflow-hidden py-0.5">
                <motion.span className="block" variants={maskLineVariants(reduced, 0)}>
                  Engineering
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span className="block text-[var(--fg-frost)]" variants={maskLineVariants(reduced, 0.09)}>
                  quiet, verified
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span className="block" variants={maskLineVariants(reduced, 0.18)}>
                  systems.
                </motion.span>
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Bottom Asymmetric Split: Left Intro/Links + Right Dark-Frosted Architecture Inspector */}
        <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-end min-w-0">
          {/* Bottom-Left: Concise Bio, Compact Meta & Primary Actions */}
          <motion.div
            initial="hidden"
            animate={introReady ? 'visible' : 'hidden'}
            variants={staggerContainerVariants(0.06, 0.18)}
            className="lg:col-span-6 space-y-5 min-w-0"
          >
            <motion.p
              variants={fadeUpVariants(reduced, 12)}
              className="font-sans font-light text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed max-w-md"
            >
              I’m <span className="text-[var(--fg)] font-normal">Adarsh More</span>—designing resilient multi-tenant platforms, deterministic verification engines, bytecode virtual machines, and OS tooling.
            </motion.p>

            <motion.div
              variants={fadeUpVariants(reduced, 10)}
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <motion.button
                type="button"
                onClick={() => scrollToSection('work')}
                {...tactileProps(reduced)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 font-sans text-xs font-medium text-[var(--bg)] hover:bg-white transition-colors shadow-[var(--shadow-sm)]"
              >
                <span>Explore Projects</span>
                <FiArrowDown size={13} />
              </motion.button>

              <div className="flex items-center gap-4 font-mono text-xs text-[var(--fg-muted)]">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="hover:text-[var(--accent-cyan)] transition-colors"
                >
                  GitHub ↗
                </a>
                <span className="text-[var(--fg-dim)]">·</span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="hover:text-[var(--accent-cyan)] transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </motion.div>

            {/* Compact Metadata Strip */}
            <motion.div
              variants={fadeUpVariants(reduced, 8)}
              className="pt-3 border-t border-[var(--fg-line)] flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] text-[var(--fg-dim)] max-w-md"
            >
              <span className="text-[var(--fg-muted)]">{personalInfo.location}</span>
              <span>·</span>
              <span>Integrated B.Tech CSE</span>
              <span>·</span>
              <span className="text-[var(--accent-cyan)]">5 Verified Systems</span>
            </motion.div>
          </motion.div>

          {/* Bottom-Right: Single Restrained Dark Frosted Technical Element */}
          <motion.div
            id="inspector"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: reduced ? 0.01 : TIMING.cinematic, ease: EASING.editorial, delay: introReady ? 0.22 : 0 }}
            className="lg:col-span-6 min-w-0 w-full"
          >
            <ArchitectureInspector />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
