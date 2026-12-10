import React from 'react';
import { CricketBallIcon, CricketStumpsIcon } from './CricketIcons';

/**
 * Cricket-themed section dividers: Pitch, Boundary Rope, and Ball Stitching.
 */
export function CricketDivider({
  variant = 'pitch',
}: {
  variant?: 'pitch' | 'rope' | 'stitch';
}) {
  if (variant === 'rope') {
    return (
      <div aria-hidden="true" className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2 sm:px-6">
        <div className="h-[3px] flex-1 rounded-full bg-gradient-to-r from-transparent via-[#ffb347]/80 to-[#b83b00]/90" />
        <div className="flex items-center gap-2 rounded-full border border-[#ffb347]/55 bg-[#0a1428] px-3 py-1 text-[11px] font-semibold tracking-widest text-[#ffb347] uppercase">
          <CricketBallIcon className="h-3.5 w-3.5 text-[#ff6b1a]" />
          <span>Boundary Rope</span>
        </div>
        <div className="h-[3px] flex-1 rounded-full bg-gradient-to-r from-[#b83b00]/90 via-[#ff7b1c]/80 to-transparent" />
      </div>
    );
  }

  if (variant === 'stitch') {
    return (
      <div aria-hidden="true" className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
        <div
          className="h-[2px] flex-1 opacity-60"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #ef4444 0px, #ef4444 8px, transparent 8px, transparent 14px)',
          }}
        />
        <CricketBallIcon className="h-4 w-4 text-[#ef4444]" />
        <div
          className="h-[2px] flex-1 opacity-60"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #ffd166 0px, #ffd166 8px, transparent 8px, transparent 14px)',
          }}
        />
      </div>
    );
  }

  // Default: Pitch Crease Divider
  return (
    <div aria-hidden="true" className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-400/45 to-emerald-400/20" />
      <div className="flex items-center gap-2 border-x border-white/25 px-4 py-0.5 text-emerald-300">
        <CricketStumpsIcon className="h-4 w-4" />
        <span className="font-scoreboard text-[11px] tracking-widest uppercase">22 Yards</span>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-emerald-400/20 via-emerald-400/45 to-transparent" />
    </div>
  );
}
