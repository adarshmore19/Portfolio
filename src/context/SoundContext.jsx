/* oxlint-disable react/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import { sound } from '../utils/audio';

const SoundContext = createContext();

export function SoundProvider({ children }) {
  // Disabled by default unless the user explicitly enabled audio ('false' = unmuted)
  const [muted, setMuted] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('adarsh_portfolio_sound_muted');
        return saved !== 'false';
      } catch {
        return true;
      }
    }
    return true;
  });

  useEffect(() => {
    sound.setMuted(muted);
    try {
      localStorage.setItem('adarsh_portfolio_sound_muted', String(muted));
    } catch {
      // Ignore storage access failures
    }
  }, [muted]);

  const toggleSound = () => {
    setMuted((prev) => {
      const next = !prev;
      sound.setMuted(next);
      if (!next) {
        sound.playSuccess();
      }
      return next;
    });
  };

  return (
    <SoundContext.Provider value={{ muted, toggleSound, sound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSoundContext() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSoundContext must be used within a SoundProvider');
  }
  return ctx;
}
