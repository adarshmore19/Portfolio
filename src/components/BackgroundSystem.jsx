import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import pavilionImg from '../assets/atmos-pavilion.webp';

/**
 * Full-Screen Cinematic Atmospheric Environment.
 * Renders the Misty Architectural Research Pavilion with scroll-linked depth,
 * gentle mist drift, controlled contrast scrims, and fine photographic grain.
 */
export default function BackgroundSystem() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -36]);
  const imageScale = useTransform(scrollYProgress, [0, 1], reduced ? [1.02, 1.02] : [1.04, 1.1]);
  const scrollVeilOpacity = useTransform(scrollYProgress, [0, 0.22, 1], [0.12, 0.64, 0.78]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[var(--bg)]"
    >
      {/* Parallax Architectural Environment (extra vertical bleed prevents bottom gap at max scroll) */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute -inset-y-12 inset-x-0 will-change-transform"
      >
        <img
          src={pavilionImg}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[62%_center] sm:object-center select-none"
        />
      </motion.div>

      {/* Directional Contrast Scrims (preserving pavilion detail while ensuring AA text legibility) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,13,20,0.28) 0%, rgba(8,13,20,0.08) 38%, rgba(8,13,20,0.52) 78%, rgba(8,13,20,0.78) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 22% 28%, rgba(14,25,36,0.28) 0%, transparent 72%)',
        }}
      />

      {/* Subtle Horizontal Mist Drift Layer */}
      <div
        className={`absolute -inset-x-12 inset-y-0 opacity-35 ${reduced ? '' : 'mist-drift'}`}
        style={{
          background:
            'radial-gradient(ellipse 55% 38% at 30% 25%, rgba(139,160,178,0.16), transparent 70%), radial-gradient(ellipse 50% 35% at 75% 65%, rgba(110,196,216,0.08), transparent 72%)',
        }}
      />

      {/* Scroll-Deepening Atmospheric Veil for Lower Sections */}
      <motion.div
        style={{ opacity: scrollVeilOpacity }}
        className="absolute inset-0 bg-[var(--bg)]"
      />

      {/* Fine Photographic Grain Overlay */}
      <div className="absolute inset-0 grain-overlay opacity-[0.035]" />
    </div>
  );
}
