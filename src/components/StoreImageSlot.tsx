import React, { useEffect, useState } from 'react';
import { ImagePlus, QrCode } from 'lucide-react';

interface StoreImageSlotProps {
  src: string;
  alt: string;
  slotLabel: string;
  aspectClass?: string;
  variant?: 'product' | 'qr';
  compact?: boolean;
}

/**
 * Dedicated visual container for owner-supplied product, reward & QR images.
 * Automatically renders the image once dropped into /public/images/...,
 * and falls back cleanly without broken image frames before upload.
 */
export function StoreImageSlot({
  src,
  alt,
  slotLabel,
  aspectClass = 'aspect-[16/10]',
  variant = 'product',
  compact = false,
}: StoreImageSlotProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  // Handle ESC key to close zoomed modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsZoomed(false);
      }
    };
    if (isZoomed) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomed]);

  if (variant === 'qr') {
    return (
      <>
        <div
          onClick={() => !imgFailed && setIsZoomed(true)}
          title={!imgFailed ? "Click to view zoomed QR code" : undefined}
          className={`relative mx-auto w-full max-w-[290px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-md transition-all duration-200 ${
            !imgFailed ? 'cursor-pointer hover:border-orange-400 hover:shadow-lg group' : ''
          } ${aspectClass}`}
        >
          {!imgFailed ? (
            <div className="relative flex h-full w-full items-center justify-center rounded-xl bg-white p-3">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <div className="absolute bottom-2 right-2 rounded-lg bg-slate-900/75 px-2 py-1 text-[10px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100 flex items-center gap-1 backdrop-blur-sm">
                <span>Click to Zoom</span>
              </div>
            </div>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-orange-300 bg-gradient-to-br from-slate-50 via-white to-orange-50/40 p-5 text-center">
              <span
                aria-hidden="true"
                className="absolute top-3 left-3 h-5 w-5 rounded-tl-md border-t-2 border-l-2 border-[#ea580c]"
              />
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 h-5 w-5 rounded-tr-md border-t-2 border-r-2 border-[#ea580c]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-3 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#c2410c]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 h-5 w-5 rounded-br-md border-r-2 border-b-2 border-[#c2410c]"
              />

              <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-[#ea580c]">
                <QrCode className="h-9 w-9" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-sm font-bold text-slate-900">{slotLabel}</p>
              <p className="mt-1 text-xs text-slate-600">
                QR image slot reserved for checkout
              </p>
              <code className="font-scoreboard mt-3 rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-[#c2410c]">
                public{src}
              </code>
            </div>
          )}
        </div>

        {/* Zoomed QR Modal Lightbox */}
        {isZoomed && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Zoomed Payment QR Code Window"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md animate-page-enter"
            onClick={() => setIsZoomed(false)}
          >
            <div
              className="relative w-full max-w-md rounded-3xl border border-orange-300/40 bg-white p-6 shadow-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#c2410c] uppercase">
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  <span>Payment QR Code (Zoomed)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsZoomed(false)}
                  className="rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors"
                  aria-label="Close zoomed QR"
                >
                  ✕
                </button>
              </div>

              <div className="my-5 flex justify-center bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-inner">
                <img
                  src={src}
                  alt={alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto object-contain rounded-xl shadow-md"
                />
              </div>

              <p className="font-display text-base font-bold text-slate-900">
                Scan using any UPI app to complete payment
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Tap anywhere outside or close button to return.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsZoomed(false)}
                  className="btn-cricstar-primary flex w-full items-center justify-center py-2.5 rounded-xl text-sm font-bold"
                >
                  Close Zoomed View
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  if (compact) {
    const fileName = src.split('/').pop() ?? src;
    return (
      <div
        title={`Drop image at public${src}`}
        className={`relative shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${aspectClass}`}
      >
        {!imgFailed ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain bg-white"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 text-[#ea580c]">
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="mt-1.5 text-[10px] font-semibold text-slate-800">{slotLabel}</span>
            <code className="font-scoreboard mt-0.5 max-w-full truncate px-1 text-[9px] text-slate-500">
              {fileName}
            </code>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-orange-50/35 ${aspectClass}`}
    >
      {!imgFailed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full bg-white object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(234,88,12,0.06),transparent_65%)]"
          />
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-[#ea580c]">
            <ImagePlus className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="relative mt-3 font-display text-sm font-semibold text-slate-900">
            {slotLabel}
          </p>
          <p className="relative mt-1 text-xs text-slate-500">Image space ready</p>
          <code className="font-scoreboard relative mt-2 rounded border border-slate-200 bg-white px-2 py-0.5 text-[10px] text-slate-600">
            public{src}
          </code>
        </div>
      )}
    </div>
  );
}
