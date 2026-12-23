import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { createGameConfig } from '../../game/dead-signal/config/gameConfig';
import { BootScene } from '../../game/dead-signal/scenes/BootScene';
import { EndingScene } from '../../game/dead-signal/scenes/EndingScene';
import { HollowsScene } from '../../game/dead-signal/scenes/HollowsScene';
import { HouseScene } from '../../game/dead-signal/scenes/HouseScene';
import { MainMenuScene } from '../../game/dead-signal/scenes/MainMenuScene';
import { PauseScene } from '../../game/dead-signal/scenes/PauseScene';
import { PreloadScene } from '../../game/dead-signal/scenes/PreloadScene';
import { RelayScene } from '../../game/dead-signal/scenes/RelayScene';
import { AudioSystem } from '../../game/dead-signal/systems/AudioSystem';
import { InvestigationSystem } from '../../game/dead-signal/systems/InvestigationSystem';
import GameLoadingScreen from './GameLoadingScreen';

interface DeadSignalGameProps {
  onExit: () => void;
  onLearnMore: () => void;
}

export default function DeadSignalGame({ onExit, onLearnMore }: DeadSignalGameProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [subtitle, setSubtitle] = useState('');

  const onExitRef = useRef(onExit);
  const onLearnMoreRef = useRef(onLearnMore);
  useEffect(() => {
    onExitRef.current = onExit;
    onLearnMoreRef.current = onLearnMore;
  }, [onExit, onLearnMore]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const investigation = new InvestigationSystem();
    const audio = new AudioSystem();

    const scenes = [
      BootScene,
      PreloadScene,
      MainMenuScene,
      HouseScene,
      HollowsScene,
      RelayScene,
      PauseScene,
      EndingScene,
    ];

    const config = createGameConfig(container, scenes);
    const game = new Phaser.Game(config);

    game.registry.set('services', {
      investigation,
      audio,
      callbacks: {
        onLoadProgress: (p: number) => setLoadProgress(p),
        onLoadComplete: () => setLoaded(true),
        onSubtitle: (text: string) => setSubtitle(text),
        onExitToPortfolio: () => onExitRef.current(),
        onLearnMore: () => onLearnMoreRef.current(),
      },
    });

    return () => {
      audio.destroy();
      game.destroy(true);
    };
  }, []);

  return (
    <div className="relative h-full w-full bg-[#080D14] overflow-hidden">
      <div
        ref={mountRef}
        className="h-full w-full"
        tabIndex={0}
        aria-label="Dead Signal interactive game canvas"
      />

      {!loaded && <GameLoadingScreen progress={loadProgress} />}

      {/* Screen-reader live subtitle mirror */}
      <div aria-live="polite" className="sr-only">
        {subtitle}
      </div>
    </div>
  );
}

