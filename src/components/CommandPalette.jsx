import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiSearch, FiCode, FiMail, FiVolume2, FiVolumeX, FiCheck, FiBriefcase, FiLayers, FiExternalLink, FiCornerDownLeft, FiAward, FiBookOpen } from 'react-icons/fi';
import { sound } from '../utils/audio';
import { useSoundContext } from '../context/SoundContext';
import { personalInfo, projects } from '../data/projects';
import { backdropVariants, dialogVariants, SPRING } from '../utils/motion';

export default function CommandPalette({ isOpen, onClose, onLaunchGame }) {
  const reduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const { muted, toggleSound } = useSoundContext();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    onClose();
  };

  const commands = [
    {
      id: 'nav-work',
      label: 'Navigate to Featured Systems',
      description: 'CareOS Saathi, Spastata, MiniLang, KernelLab, PRISM',
      category: 'Navigation',
      icon: FiCode,
      action: () => scrollTo('work'),
    },
    {
      id: 'nav-dead-signal',
      label: 'Play Dead Signal: The Last Transmission',
      description: 'Launch interactive 2.5D isometric Phaser 3 mystery episode',
      category: 'Interactive',
      icon: FiCode,
      action: () => {
        if (onLaunchGame) {
          onLaunchGame();
        } else {
          scrollTo('dead-signal');
        }
      },
    },
    {
      id: 'nav-experience',
      label: 'Navigate to Engineering Experience & Technology',
      description: 'Project-to-technology mapping across builds',
      category: 'Navigation',
      icon: FiBriefcase,
      action: () => scrollTo('experience'),
    },
    {
      id: 'nav-skills',
      label: 'Navigate to Technical Capabilities',
      description: 'Interactive technology-to-project engineering matrix',
      category: 'Navigation',
      icon: FiLayers,
      action: () => scrollTo('skills'),
    },
    {
      id: 'nav-recognition',
      label: 'Navigate to Hackathons & Recognition',
      description: 'SIH 2025/2026, Seva First, Catalyst by MnM, CodeAstra, Adaptics',
      category: 'Navigation',
      icon: FiAward,
      action: () => scrollTo('recognition'),
    },
    {
      id: 'nav-education',
      label: 'Navigate to Higher Education',
      description: 'MIT-WPU — Integrated B.Tech in Computer Science Engineering',
      category: 'Navigation',
      icon: FiBookOpen,
      action: () => scrollTo('education'),
    },
    {
      id: 'nav-contact',
      label: 'Navigate to Direct Contact',
      description: 'Direct inquiry form and email communication',
      category: 'Navigation',
      icon: FiMail,
      action: () => scrollTo('contact'),
    },
    ...projects.map((proj) => ({
      id: `repo-${proj.id}`,
      label: `Open Repository: ${proj.title}`,
      description: proj.tagline,
      category: 'Open Source',
      icon: FiExternalLink,
      action: () => {
        window.open(proj.links.github, '_blank', 'noreferrer');
        onClose();
      },
    })),
    {
      id: 'action-copy-email',
      label: `Copy Contact Email (${personalInfo.email})`,
      description: 'Copy address to clipboard',
      category: 'Actions',
      icon: FiMail,
      action: () => {
        navigator.clipboard?.writeText(personalInfo.email);
        sound.playSuccess();
        setCopied(true);
        window.setTimeout(() => {
          setCopied(false);
          onClose();
        }, 1000);
      },
    },
    {
      id: 'action-sound-toggle',
      label: `Toggle Web Audio Feedback (${muted ? 'Disabled' : 'Enabled'})`,
      description: 'Zero-dependency mechanical sound synthesizer',
      category: 'Preferences',
      icon: muted ? FiVolumeX : FiVolume2,
      action: () => {
        toggleSound();
        onClose();
      },
    },
    {
      id: 'profile-github',
      label: 'Open GitHub Profile',
      description: 'github.com/adarshmore19',
      category: 'Profiles',
      icon: FiExternalLink,
      action: () => {
        window.open(personalInfo.github, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      id: 'profile-linkedin',
      label: 'Open LinkedIn Profile',
      description: 'linkedin.com/in/adarsh-more-b62361329',
      category: 'Profiles',
      icon: FiExternalLink,
      action: () => {
        window.open(personalInfo.linkedin, '_blank', 'noreferrer');
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      cmd.label.toLowerCase().includes(q) ||
      cmd.description.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (!isOpen) return;

    const previousFocused = document.activeElement;
    sound.playWarp();
    setQuery('');
    setSelectedIndex(0);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 35);
    document.body.style.overflow = 'hidden';

    const handleGlobalKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        sound.playClick();
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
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
    window.addEventListener('keydown', handleGlobalKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleGlobalKey);
      document.body.style.overflow = '';
      if (previousFocused && typeof previousFocused.focus === 'function') {
        previousFocused.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!filteredCommands.length) return;
      sound.playHover();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!filteredCommands.length) return;
      sound.playHover();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        sound.playClick();
        filteredCommands[selectedIndex].action();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="command-palette-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.14 }}
          className="fixed inset-0 z-[120] flex items-start justify-center p-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu"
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
            ref={dialogRef}
            data-lenis-prevent
            variants={dialogVariants(reduced, -8)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 w-full max-w-xl rounded-2xl glass-modal text-[var(--fg)] overflow-hidden focus:outline-none"
          >
            <div className="flex items-center border-b border-[var(--fg-line)] px-4 py-3 bg-[rgba(8,13,20,0.45)]">
              <FiSearch className="mr-3 text-[var(--accent-cyan)] shrink-0" size={16} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search sections, repositories, or actions..."
                className="w-full bg-transparent font-sans text-xs sm:text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-dim)]"
                aria-label="Type a command or search query"
              />
              <span className="rounded-md border border-[var(--fg-line)] bg-[var(--glass-01-bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-dim)]">
                ESC
              </span>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-0.5" role="listbox">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-[var(--fg-dim)]">
                  No matching actions or systems found for &quot;{query}&quot;.
                </div>
              ) : (
                filteredCommands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const isSelected = selectedIndex === idx;

                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        sound.playClick();
                        cmd.action();
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`relative w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors font-sans ${
                        isSelected ? 'text-[var(--bg)] font-medium' : 'text-[var(--fg)]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="palette-active-item"
                          transition={SPRING.tactile}
                          className="absolute inset-0 rounded-xl bg-[var(--fg)]"
                        />
                      )}

                      <div className="relative z-10 flex items-center gap-3 min-w-0">
                        <Icon
                          size={15}
                          className={`shrink-0 ${
                            isSelected ? 'text-[var(--bg)]' : 'text-[var(--accent-cyan)]'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="text-xs truncate font-medium">{cmd.label}</div>
                          <div
                            className={`text-[11px] truncate ${
                              isSelected ? 'text-[var(--bg)]/75' : 'text-[var(--fg-muted)]'
                            }`}
                          >
                            {cmd.description}
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center gap-2 shrink-0 ml-3">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            isSelected ? 'text-[var(--bg)]/80' : 'text-[var(--fg-dim)]'
                          }`}
                        >
                          {cmd.category}
                        </span>
                        {isSelected && <FiCornerDownLeft size={12} className="text-[var(--bg)]/85" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--fg-line)] bg-[var(--glass-01-bg)] px-4 py-2 font-mono text-[11px] text-[var(--fg-dim)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              {copied && (
                <span className="text-[var(--status-active)] font-medium flex items-center gap-1">
                  <FiCheck /> Email Copied
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
