import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Ticket, X } from 'lucide-react';
import { ALL_ORDER_ITEMS, BRAND_CONFIG } from '../data/cricstarData';
import { triggerSixBurst } from './SixConfetti';

interface OpenTicketModalProps {
  isOpen: boolean;
  selectedItemId: string;
  onSelectItemId: (id: string) => void;
  onClose: () => void;
}

/**
 * Interactive "Open Ticket" assistant modal.
 * Helps buyers prepare a clean verification note for bot-perms staff,
 * copy it in one click, and open the Discord Ticket channel.
 */
export function OpenTicketModal({
  isOpen,
  selectedItemId,
  onSelectItemId,
  onClose,
}: OpenTicketModalProps) {
  const [discordUsername, setDiscordUsername] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentItem =
    ALL_ORDER_ITEMS.find((item) => item.id === selectedItemId) ?? ALL_ORDER_ITEMS[0];

  const ticketMessage = [
    'Hello CricStar Staff (with bot perms),',
    `I would like to purchase: ${currentItem.name} (${currentItem.category})`,
    `Listed Price: ${currentItem.priceSummary}`,
    discordUsername.trim()
      ? `Discord Username / ID: ${discordUsername.trim()}`
      : 'Discord Username / ID: [Enter your Discord tag/ID]',
    'Please confirm availability so I can scan the QR code and share the screenshot.',
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ticketMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="open-ticket-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <Ticket className="h-5 w-5 text-[#ea580c]" aria-hidden="true" />
            <h2 id="open-ticket-title" className="font-display text-xl font-bold text-slate-900">
              Open Purchase Ticket
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ticket dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="ticket-item-select"
              className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Item to Purchase
            </label>
            <select
              id="ticket-item-select"
              value={currentItem.id}
              onChange={(e) => onSelectItemId(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#ea580c] focus:outline-none"
            >
              {ALL_ORDER_ITEMS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.category} · {item.name} ({item.priceSummary})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ticket-discord-user"
              className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Your Discord Username or ID (Optional)
            </label>
            <input
              id="ticket-discord-user"
              type="text"
              value={discordUsername}
              onChange={(e) => setDiscordUsername(e.target.value)}
              placeholder="e.g. username or 123456789012345678"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#ea580c] focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide text-slate-700 uppercase">
                Staff Verification Message
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-[#c2410c] transition-colors hover:bg-orange-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-600">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
            <pre className="mt-1.5 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed whitespace-pre-wrap text-slate-700">
              {ticketMessage}
            </pre>
          </div>

          <p className="text-xs leading-relaxed text-slate-600">
            First contact any staff member with bot perms in your ticket. Scan the QR code only
            after their confirmation, then share your screenshot for immediate delivery.
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <a
            href={BRAND_CONFIG.ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => triggerSixBurst(e.clientX, e.clientY, 'TICKET!')}
            className="btn-cricstar-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold"
          >
            <span>Open Ticket in Discord</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
