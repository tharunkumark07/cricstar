import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePreferences';

interface ConfettiBurst {
  id: number;
  x: number;
  y: number;
  label: string;
}

const COLORS = ['#ffd166', '#ff8c42', '#38bdf8', '#22c55e', '#ec4899', '#ef4444'];

/**
 * Trigger a celebratory "SIX!" confetti fireworks burst anywhere on screen.
 */
export function triggerSixBurst(x?: number, y?: number, label = 'SIX!') {
  if (typeof window === 'undefined') return;
  const cx = x ?? window.innerWidth / 2;
  const cy = y ?? window.innerHeight / 2;
  window.dispatchEvent(
    new CustomEvent('cricstar-six-burst', {
      detail: { x: cx, y: cy, label },
    }),
  );
}

/**
 * Global GPU-friendly confetti / fireworks overlay for key actions.
 * Disabled automatically when prefers-reduced-motion is active.
 */
export function SixConfettiLayer() {
  const reducedMotion = usePrefersReducedMotion();
  const [bursts, setBursts] = useState<ConfettiBurst[]>([]);

  useEffect(() => {
    if (reducedMotion) return;

    let idSeq = 1;
    const handleBurst = (event: Event) => {
      const custom = event as CustomEvent<{ x: number; y: number; label: string }>;
      const id = idSeq++;
      setBursts((prev) => [
        ...prev.slice(-3),
        {
          id,
          x: custom.detail.x,
          y: custom.detail.y,
          label: custom.detail.label || 'SIX!',
        },
      ]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 950);
    };

    window.addEventListener('cricstar-six-burst', handleBurst);
    return () => window.removeEventListener('cricstar-six-burst', handleBurst);
  }, [reducedMotion]);

  if (reducedMotion || bursts.length === 0) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: burst.x, top: burst.y }}
        >
          <span className="animate-page-enter font-sport absolute -translate-x-1/2 -translate-y-8 rounded-md bg-gradient-to-r from-[#ffc266] via-[#ff7b1c] to-[#b83b00] px-2.5 py-0.5 text-sm font-bold text-[#040814] shadow-lg">
            {burst.label}
          </span>
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i / 18) * Math.PI * 2;
            const dist = 55 + (i % 3) * 28;
            const tx = Math.round(Math.cos(angle) * dist);
            const ty = Math.round(Math.sin(angle) * dist - 20);
            const rot = (i * 47) % 360;
            const color = COLORS[i % COLORS.length];
            return (
              <span
                key={i}
                className="animate-confetti-piece absolute h-2.5 w-2.5 rounded-sm"
                style={
                  {
                    backgroundColor: color,
                    '--tx': `${tx}px`,
                    '--ty': `${ty}px`,
                    '--rot': `${rot}deg`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
