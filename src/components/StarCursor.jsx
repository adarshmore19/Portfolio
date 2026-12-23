import { useEffect, useRef } from 'react';
import starCursorImg from '../assets/star-cursor.png';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, label, select, [tabindex]:not([tabindex="-1"])';
const TEXT_INPUT_SELECTOR = 'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

/**
 * Hardware-accelerated glowing star pointer overlay for fine-pointer devices.
 */
export default function StarCursor() {
  const posRef = useRef(null);
  const spriteRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    let active = false;
    let visible = false;
    let hoveringInteractive = false;
    let pressed = false;
    let hoveringText = false;

    const applySpriteTransform = () => {
      const sprite = spriteRef.current;
      if (!sprite) return;
      const scale = pressed ? 0.84 : hoveringInteractive ? 1.24 : 1;
      sprite.style.opacity = visible && !hoveringText ? '1' : '0';
      sprite.style.transform = `translate(-52.5%, -50.3%) scale(${scale})`;
    };

    const handlePointerMove = (e) => {
      if (!active || e.pointerType === 'touch') return;
      const el = posRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      const target = e.target instanceof Element ? e.target : null;
      const nextText = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      const nextInteractive = !nextText && Boolean(target?.closest(INTERACTIVE_SELECTOR));

      if (!visible || nextText !== hoveringText || nextInteractive !== hoveringInteractive) {
        visible = true;
        hoveringText = nextText;
        hoveringInteractive = nextInteractive;
        applySpriteTransform();
      }
    };

    const handlePointerDown = (e) => {
      if (!active || e.pointerType === 'touch') return;
      pressed = true;
      applySpriteTransform();
    };

    const handlePointerUp = () => {
      if (!active) return;
      pressed = false;
      applySpriteTransform();
    };

    const handlePointerLeave = () => {
      visible = false;
      pressed = false;
      applySpriteTransform();
    };

    const enable = () => {
      if (active) return;
      active = true;
      document.documentElement.classList.add('has-star-cursor');
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      window.addEventListener('pointercancel', handlePointerUp, { passive: true });
      document.documentElement.addEventListener('mouseleave', handlePointerLeave);
      window.addEventListener('blur', handlePointerLeave);
    };

    const disable = () => {
      if (!active) return;
      active = false;
      visible = false;
      pressed = false;
      hoveringInteractive = false;
      hoveringText = false;
      document.documentElement.classList.remove('has-star-cursor');
      applySpriteTransform();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };

    const syncMode = () => {
      if (pointerQuery.matches) enable();
      else disable();
    };

    syncMode();
    pointerQuery.addEventListener('change', syncMode);

    return () => {
      pointerQuery.removeEventListener('change', syncMode);
      disable();
    };
  }, []);

  return (
    <div
      ref={posRef}
      aria-hidden="true"
      className="fixed left-0 top-0 z-[9999] pointer-events-none select-none will-change-transform"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      <img
        ref={spriteRef}
        src={starCursorImg}
        alt=""
        draggable={false}
        className="block w-[46px] h-auto max-w-none transition-[transform,opacity] duration-150 ease-out drop-shadow-[0_0_8px_rgba(110,196,216,0.55)]"
        style={{
          opacity: 0,
          transform: 'translate(-52.5%, -50.3%) scale(1)',
        }}
      />
    </div>
  );
}

