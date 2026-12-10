/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { OpenTicketModal } from './components/OpenTicketModal';
import { ScoreboardTicker } from './components/ScoreboardTicker';
import { SixConfettiLayer, triggerSixBurst } from './components/SixConfetti';
import { StadiumLoader } from './components/StadiumLoader';
import { ALL_ORDER_ITEMS, StoreTabId } from './data/cricstarData';
import { StorePage } from './pages/StorePage';

export default function App() {
  const [activeTab, setActiveTab] = useState<StoreTabId>('specials');
  const [selectedItemId, setSelectedItemId] = useState<string>(ALL_ORDER_ITEMS[0].id);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const handleProceedToPayment = (itemId: string, clientX?: number, clientY?: number) => {
    setSelectedItemId(itemId);
    setActiveTab('payment');
    triggerSixBurst(clientX, clientY, 'PAYMENT');
    const workspace = document.getElementById('store-workspace');
    if (workspace) {
      workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenTicket = (itemId?: string) => {
    if (itemId) {
      setSelectedItemId(itemId);
    }
    setTicketModalOpen(true);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-slate-900">
      <StadiumLoader />
      <SixConfettiLayer />

      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#ea580c] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to store
      </a>

      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenTicket={() => handleOpenTicket()}
      />
      <ScoreboardTicker />

      <main id="main-content" className="flex-1">
        <StorePage
          activeTab={activeTab}
          selectedItemId={selectedItemId}
          onSelectItemId={setSelectedItemId}
          onProceedToPayment={handleProceedToPayment}
        />
      </main>

      <Footer
        onSelectTab={setActiveTab}
        onOpenLegal={setLegalModal}
      />

      <OpenTicketModal
        isOpen={ticketModalOpen}
        selectedItemId={selectedItemId}
        onSelectItemId={setSelectedItemId}
        onClose={() => setTicketModalOpen(false)}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
