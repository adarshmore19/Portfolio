import { lazy, Suspense, useEffect, useRef } from 'react';
import GameExitControl from './GameExitControl';
import GameLoadingScreen from './GameLoadingScreen';

const LazyDeadSignalGame = lazy(() => import('./DeadSignalGame'));

interface DeadSignalLauncherProps {
  isOpen: boolean;
  onClose: () => void;
  onLearnMore: () => void;
}

export default function DeadSignalLauncher({
  isOpen,
  onClose,
  onLearnMore,
}: DeadSignalLauncherProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      containerRef.current?.focus();
    }, 30);

    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !containerRef.current) return;
      const focusables = containerRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [tabindex]:not([tabindex="-1"]), canvas'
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
    };

    window.addEventListener('keydown', handleTabTrap);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleTabTrap);
      document.body.style.overflow = prevOverflow;
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Dead Signal: The Last Transmission"
      className="fixed inset-0 z-[110] bg-[#080D14] focus:outline-none"
    >
      <GameExitControl onExit={onClose} />

      <Suspense fallback={<GameLoadingScreen progress={0.15} />}>
        <LazyDeadSignalGame onExit={onClose} onLearnMore={onLearnMore} />
      </Suspense>
    </div>
  );
}

