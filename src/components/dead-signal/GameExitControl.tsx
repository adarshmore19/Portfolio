import { FiX } from 'react-icons/fi';

interface GameExitControlProps {
  onExit: () => void;
}

export default function GameExitControl({ onExit }: GameExitControlProps) {
  return (
    <button
      type="button"
      onClick={onExit}
      className="fixed top-4 right-4 z-30 inline-flex items-center gap-1.5 rounded-full border border-[rgba(226,236,245,0.24)] bg-[rgba(10,14,20,0.88)] px-3.5 py-1.5 font-mono text-[11px] text-[#F3F5F7] hover:border-[#6EC4D8] hover:text-[#6EC4D8] transition-colors backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      aria-label="Exit Dead Signal and return to portfolio"
    >
      <FiX size={13} />
      <span>Return to Portfolio</span>
    </button>
  );
}

