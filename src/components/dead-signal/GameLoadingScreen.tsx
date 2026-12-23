import { motion, useReducedMotion } from 'framer-motion';

interface GameLoadingScreenProps {
  progress: number;
}

export default function GameLoadingScreen({ progress }: GameLoadingScreenProps) {
  const reduced = useReducedMotion();
  const pct = Math.max(0, Math.min(100, Math.round(progress * 100)));

  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080D14] px-6 text-center select-none"
    >
      <div className="w-full max-w-sm space-y-5">
        <div className="flex items-center justify-center gap-2 font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6EC4D8]">
          <span
            className={`h-2 w-2 rounded-full bg-[#6EC4D8] ${reduced ? '' : 'animate-pulse'}`}
            aria-hidden="true"
          />
          <span>Initializing Dead Signal</span>
        </div>

        <h2 className="font-sans font-light text-3xl tracking-tight text-[#F3F5F7]">
          DEAD SIGNAL
        </h2>

        <div className="space-y-2">
          <div className="h-1 w-full rounded-full bg-[#152230] overflow-hidden">
            <motion.div
              className="h-full bg-[#6EC4D8]"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: reduced ? 0.01 : 0.12 }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] text-[#8BA0B2] tabular-nums">
            <span>Loading maps &amp; pixel sheets</span>
            <span>{pct}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

