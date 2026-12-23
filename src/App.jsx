import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import BackgroundSystem from './components/BackgroundSystem';
import CinematicIntro, { INTRO_STORAGE_KEY } from './components/CinematicIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import DeadSignalPreview from './components/dead-signal/DeadSignalPreview';
import DeadSignalLauncher from './components/dead-signal/DeadSignalLauncher';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Hackathons from './components/Hackathons';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingDock from './components/FloatingDock';
import CommandPalette from './components/CommandPalette';
import StarCursor from './components/StarCursor';
import { SoundProvider } from './context/SoundContext';
import { SPRING } from './utils/motion';

function PortfolioContent() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const lenisRef = useRef(null);
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    try {
      return sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  // Initialize smooth scrolling with Lenis (respects reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let animId;
    function raf(time) {
      lenis.raf(time);
      animId = requestAnimationFrame(raf);
    }

    animId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while full-screen Dead Signal game is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (gameOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [gameOpen]);

  // Global Ctrl+K / Cmd+K listener (disabled during intro or full-screen game)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!introDone || gameOpen) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [introDone, gameOpen]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING.scroll);

  const handleLearnMore = () => {
    setGameOpen(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.getElementById('dead-signal')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }, 60);
  };

  const bgInert = !introDone || gameOpen ? true : undefined;

  return (
    <div className="relative min-h-screen text-[var(--fg)] overflow-x-clip">
      <StarCursor />
      <BackgroundSystem />

      <CinematicIntro active={!introDone} onComplete={() => setIntroDone(true)} />

      {/* Precision Atmospheric Top Scroll Bar */}
      <motion.div
        className="fixed left-0 top-0 z-[100] h-[2px] w-full origin-left pointer-events-none"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, var(--accent), var(--accent-cyan), var(--accent-highlight))',
        }}
      />

      {/* Scroll-revealed Sticky Navigation */}
      <div inert={bgInert}>
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      </div>

      <main id="main" inert={bgInert} className="relative z-10 min-w-0">
        <Hero
          introReady={introDone}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
          <Projects />
          <DeadSignalPreview onLaunch={() => setGameOpen(true)} />
          <Experience />
          <Skills />
          <Hackathons />
          <Education />
          <Contact />
        </div>
      </main>

      <div inert={bgInert}>
        <Footer />
        {/* Persistent Quick Action Dock */}
        <FloatingDock onOpenPalette={() => setPaletteOpen(true)} />
      </div>

      {/* Command Palette */}
      <CommandPalette
        isOpen={paletteOpen && !gameOpen}
        onClose={() => setPaletteOpen(false)}
        onLaunchGame={() => {
          setPaletteOpen(false);
          setGameOpen(true);
        }}
      />

      {/* Lazy Full-Screen Dead Signal Game Launcher */}
      <DeadSignalLauncher
        isOpen={gameOpen}
        onClose={() => setGameOpen(false)}
        onLearnMore={handleLearnMore}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <PortfolioContent />
      </SoundProvider>
    </MotionConfig>
  );
}
