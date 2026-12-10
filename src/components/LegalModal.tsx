import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [type, onClose]);

  if (!type) return null;

  const isTerms = type === 'terms';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <h2 id="legal-modal-title" className="font-display text-2xl font-bold text-slate-900">
            {isTerms ? 'CricStar Store Terms of Purchase' : 'CricStar Store Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-600">
          {isTerms ? (
            <>
              <p>
                All CricStar Store purchases grant digital packs, boosters, VIP passes, or cosmetics
                delivered directly to the Discord User ID provided at checkout.
              </p>
              <p>
                Virtual items hold no real-world monetary value outside CricStar and may not be
                resold for real currency. Verify your Discord User ID carefully before completing
                checkout.
              </p>
              <p>
                For order verification, billing questions, or delivery assistance, please contact
                store staff through the Order Support link in the footer.
              </p>
            </>
          ) : (
            <>
              <p>
                CricStar Store collects only the checkout identifiers required to fulfill your order
                and deliver digital items to your Discord account ID.
              </p>
              <p>
                Payment details are processed securely by the external checkout provider; CricStar
                Store never stores raw card numbers or sensitive billing credentials.
              </p>
              <p>
                You may request order history removal or privacy assistance at any time via Order
                Support.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-cricstar-primary min-h-10 rounded-lg px-5 py-2 text-sm font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
