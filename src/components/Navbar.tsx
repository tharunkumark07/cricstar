import React, { useEffect, useState } from 'react';
import { Crown, Menu, Package, QrCode, Ticket, X } from 'lucide-react';
import { CricketBallIcon, CricketBatIcon, CricketTrophyIcon } from './CricketIcons';
import { BRAND_CONFIG, STORE_TABS, StoreTabId } from '../data/cricstarData';

interface NavbarProps {
  activeTab: StoreTabId;
  onSelectTab: (tab: StoreTabId) => void;
  onOpenTicket: () => void;
}

function renderNavIcon(tabId: StoreTabId, isActive: boolean) {
  const cls = `h-3.5 w-3.5 shrink-0 ${isActive ? 'text-[#ea580c]' : 'text-slate-500'}`;
  switch (tabId) {
    case 'specials':
      return <Crown className={cls} aria-hidden="true" />;
    case 'packs':
      return <Package className={cls} aria-hidden="true" />;
    case 'custom-cards':
      return <CricketBatIcon className={cls} />;
    case 'cards':
      return <CricketBallIcon className={cls} />;
    case 'payment':
      return <QrCode className={cls} aria-hidden="true" />;
    case 'info':
      return <CricketTrophyIcon className={cls} />;
  }
}

export function Navbar({ activeTab, onSelectTab, onOpenTicket }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleTabClick = (tabId: StoreTabId) => {
    onSelectTab(tabId);
    setMobileOpen(false);
    const target = document.getElementById('store-workspace');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Zone 1: Single-Line Brand Lockup */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('specials');
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:rounded-md"
          aria-label="CricStar Official Store"
        >
          <img
            src={BRAND_CONFIG.logoSrc}
            alt={BRAND_CONFIG.logoAlt}
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              CricStar
            </span>
            <span className="hidden text-xs font-bold tracking-wider text-[#c2410c] uppercase sm:inline">
              Store
            </span>
          </div>
        </a>

        {/* Zone 2: Store Navigation Tabs with Custom Cricket & Store Icons */}
        <nav aria-label="Store sections" className="hidden items-center gap-5 md:flex lg:gap-6">
          {STORE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex shrink-0 items-center gap-1.5 py-1.5 text-[13.5px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isActive ? 'text-slate-950' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {renderNavIcon(tab.id, isActive)}
                <span>{tab.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#ffc266] via-[#ff7b1c] to-[#b83b00] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Open Ticket) + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenTicket();
            }}
            className="btn-cricstar-primary hidden min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold whitespace-nowrap sm:inline-flex"
          >
            <Ticket className="h-4 w-4" aria-hidden="true" />
            <span>Open Ticket</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-store-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-store-menu"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile store navigation" className="flex flex-col gap-1">
            {STORE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-50 text-[#c2410c]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {renderNavIcon(tab.id, isActive)}
                    <span>{tab.label}</span>
                  </span>
                  <span className="text-xs text-slate-500">{tab.shortDesc}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTicket();
              }}
              className="btn-cricstar-primary mt-3 flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold"
            >
              <Ticket className="h-4 w-4" aria-hidden="true" />
              <span>Open Ticket</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
