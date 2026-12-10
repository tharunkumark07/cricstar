import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BRAND_CONFIG, STORE_TABS, StoreTabId } from '../data/cricstarData';

interface FooterProps {
  onSelectTab: (tab: StoreTabId) => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
}

export function Footer({ onSelectTab, onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  const handleTabClick = (tab: StoreTabId) => {
    onSelectTab(tab);
    const workspace = document.getElementById('store-workspace');
    if (workspace) {
      workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand Summary */}
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND_CONFIG.logoSrc}
              alt={BRAND_CONFIG.logoAlt}
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 object-contain"
            />
            <div>
              <div className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                CricStar Store
              </div>
              <p className="text-sm text-slate-600">
                Specials, Packs, Custom Cards, Signature Cards &amp; QR Checkout.
              </p>
            </div>
          </div>

          {/* Store Tab Links */}
          <nav aria-label="Footer store tabs" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {STORE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-[#c2410c]"
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p>© {year} CricStar Store. Not affiliated with Discord Inc. or any cricket board.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={BRAND_CONFIG.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-[#c2410c]"
            >
              <span>Discord Support</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-slate-600 transition-colors hover:text-slate-900"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-slate-600 transition-colors hover:text-slate-900"
            >
              Privacy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
