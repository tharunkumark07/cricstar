import React, { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../data/cricstarData';
import { usePrefersReducedMotion } from '../hooks/usePreferences';

/**
 * Brief stadium intro loader: a cricket ball bowls in and hits the stumps,
 * then the site opens smoothly. Instantly skipped when prefers-reduced-motion is on.
 */
export function StadiumLoader() {
  const reducedMotion = usePrefersReducedMotion();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (reducedMotion) return true;
    try {
      return window.sessionStorage.getItem('cricstar_intro_seen') === '1';
    } catch {
      return false;
    }
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (reducedMotion || dismissed) {
      setDismissed(true);
      return;
    }

    try {
      window.sessionStorage.setItem('cricstar_intro_seen', '1');
    } catch {
      // Ignore storage errors in restricted frames
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 900);
    const doneTimer = window.setTimeout(() => setDismissed(true), 1220);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [reducedMotion, dismissed]);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-label="Loading CricStar stadium"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle Warm Stadium Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-radial from-[#ffb347]/25 via-[#ff7b1c]/10 to-transparent blur-2xl"
      />

      {/* Ball Hits Stumps SVG Stage */}
      <div className="relative flex flex-col items-center">
        <svg viewBox="0 0 220 120" className="h-28 w-56 overflow-visible" fill="none">
          {/* Pitch Crease Line */}
          <line x1="20" y1="102" x2="200" y2="102" stroke="#16a34a" strokeOpacity="0.65" strokeWidth="2" />

          {/* Left Stump */}
          <rect
            x="104"
            y="38"
            width="6"
            height="64"
            rx="2"
            fill="#f59e0b"
            className="animate-stump-left"
          />
          {/* Middle Stump */}
          <rect x="117" y="38" width="6" height="64" rx="2" fill="#0f172a" />
          {/* Right Stump */}
          <rect
            x="130"
            y="38"
            width="6"
            height="64"
            rx="2"
            fill="#f59e0b"
            className="animate-stump-right"
          />

          {/* Bails Flying Off */}
          <rect
            x="105"
            y="33"
            width="14"
            height="4"
            rx="2"
            fill="#ea580c"
            className="animate-bail-fly"
          />
          <rect
            x="121"
            y="33"
            width="14"
            height="4"
            rx="2"
            fill="#dc2626"
            className="animate-bail-fly"
          />

          {/* Bowling Cricket Ball */}
          <g className="animate-ball-bowl">
            <circle cx="118" cy="76" r="10" fill="#dc2626" stroke="#f59e0b" strokeWidth="1.5" />
            <path
              d="M112 70L124 82"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
          </g>
        </svg>

        <div className="mt-3 flex items-center gap-2.5">
          <img
            src={BRAND_CONFIG.logoSrc}
            alt={BRAND_CONFIG.logoAlt}
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            CricStar Store
          </span>
        </div>
        <p className="mt-1 font-scoreboard text-xs tracking-wider text-[#c2410c] uppercase">
          Entering Official Store...
        </p>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="mt-5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
