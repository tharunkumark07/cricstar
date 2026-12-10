import React from 'react';
import { TICKER_ITEMS } from '../data/cricstarData';
import { ScoreboardIcon } from './CricketIcons';

const TONE_CLASSES: Record<(typeof TICKER_ITEMS)[number]['tone'], string> = {
  red: 'bg-red-50 text-red-700 border-red-200',
  gold: 'bg-amber-50 text-amber-800 border-amber-200',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  blue: 'bg-sky-50 text-sky-700 border-sky-200',
};

/**
 * Corporate stadium scoreboard scrolling ticker.
 */
export function ScoreboardTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="CricStar stadium scoreboard highlights"
      className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-2"
    >
      <div className="mx-auto flex max-w-full items-center">
        <div className="z-10 flex shrink-0 items-center gap-2 border-r border-slate-200 bg-slate-50 px-3 sm:px-4">
          <ScoreboardIcon className="h-4 w-4 text-[#ea580c]" />
          <span className="font-scoreboard text-[11px] font-semibold tracking-wider text-[#c2410c] uppercase">
            Live Desk
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-ticker items-center gap-8 px-4">
            {repeated.map((item, idx) => (
              <div
                key={`${item.tag}-${idx}`}
                className="flex shrink-0 items-center gap-2.5 text-xs whitespace-nowrap"
              >
                <span
                  className={`rounded border px-1.5 py-0.5 font-scoreboard text-[10px] font-semibold ${TONE_CLASSES[item.tone]}`}
                >
                  {item.tag}
                </span>
                <span className="font-medium text-slate-700">{item.text}</span>
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
