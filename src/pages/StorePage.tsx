import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bot,
  Camera,
  Check,
  Coins,
  Crown,
  Flame,
  Gem,
  Gift,
  Handshake,
  Info,
  Lock,
  Megaphone,
  MessageSquare,
  Package,
  Palette,
  QrCode,
  Rocket,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CricketBallIcon,
  CricketBatIcon,
  CricketGlovesIcon,
  CricketHelmetIcon,
  CricketStumpsIcon,
  CricketTrophyIcon,
  FloodlightsIcon,
  ScoreboardIcon,
  UmpireSixIcon,
} from '../components/CricketIcons';
import { StoreImageSlot } from '../components/StoreImageSlot';
import { CRICKET_BG_POOL, pickRandomCricketBgIndex } from '../data/cricketBgImages';
import {
  ALL_ORDER_ITEMS,
  CARD_PRODUCTS,
  CATCH_MILESTONE_REWARDS,
  CUSTOM_CARD_PRODUCTS,
  PACK_PRODUCTS,
  PAYMENT_QR_CONFIG,
  PAYMENT_RULES,
  RANK_MILESTONE_REWARDS,
  SPECIAL_ROLES,
  StoreTabId,
} from '../data/cricstarData';

interface StorePageProps {
  activeTab: StoreTabId;
  selectedItemId: string;
  onSelectItemId: (itemId: string) => void;
  onProceedToPayment: (itemId: string, clientX?: number, clientY?: number) => void;
}

function renderRolePerkIcon(perk: string) {
  const lower = perk.toLowerCase();
  if (lower.includes('500 currency')) {
    return <Coins className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />;
  }
  if (lower.includes('ambassador role')) {
    return <Crown className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />;
  }
  if (lower.includes('premium role') || lower.includes('includes premium')) {
    return <Gem className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />;
  }
  if (lower.includes('channel')) {
    return <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#c2410c]" aria-hidden="true" />;
  }
  if (lower.includes('bot')) {
    return <Bot className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />;
  }
  if (lower.includes('giveaway')) {
    return <Gift className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />;
  }
  if (lower.includes('announcement')) {
    return <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" aria-hidden="true" />;
  }
  if (lower.includes('early access')) {
    return <Rocket className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" aria-hidden="true" />;
  }
  if (lower.includes('colour choice')) {
    return <Palette className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" aria-hidden="true" />;
  }
  if (lower.includes('opportunit')) {
    return <Handshake className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />;
  }
  if (lower.includes('card')) {
    return <CricketBallIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" />;
  }
  if (lower.includes('future')) {
    return <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />;
  }
  return <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />;
}

function renderCardTierIcon(cardId: string) {
  switch (cardId) {
    case 'signature-card':
      return <Crown className="h-4 w-4 text-amber-600" aria-hidden="true" />;
    case 'base-card-005':
      return <CricketBallIcon className="h-4 w-4 text-[#ea580c]" />;
    case 'base-card-001':
      return <Flame className="h-4 w-4 text-[#c2410c]" aria-hidden="true" />;
    default:
      return <Sparkles className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />;
  }
}

function renderPaymentRuleIcon(step: string) {
  switch (step) {
    case '01':
      return <MessageSquare className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />;
    case '02':
      return <QrCode className="h-4 w-4 text-sky-600" aria-hidden="true" />;
    case '03':
      return <Camera className="h-4 w-4 text-[#c2410c]" aria-hidden="true" />;
    default:
      return <Gift className="h-4 w-4 text-emerald-600" aria-hidden="true" />;
  }
}

function renderRankIcon(rankId: string) {
  const cls = 'h-5 w-5';
  switch (rankId) {
    case 'rookie':
      return <CricketBatIcon className={cls} />;
    case 'beginner':
      return <CricketBallIcon className={cls} />;
    case 'uncapped':
      return <CricketGlovesIcon className={cls} />;
    case 'capped':
      return <CricketHelmetIcon className={cls} />;
    case 'world-class':
      return <FloodlightsIcon className={cls} />;
    case 'marquee':
      return <UmpireSixIcon className={cls} />;
    case 'legends':
      return <CricketStumpsIcon className={cls} />;
    case 'eternal-legends':
      return <Flame className={cls} aria-hidden="true" />;
    case 'emperor':
      return <Crown className={cls} aria-hidden="true" />;
    case 'hall-of-fame':
      return <Award className={cls} aria-hidden="true" />;
    case 'goat':
      return <CricketTrophyIcon className={cls} />;
    default:
      return <CricketBallIcon className={cls} />;
  }
}

export function StorePage({
  activeTab,
  selectedItemId,
  onSelectItemId,
  onProceedToPayment,
}: StorePageProps) {
  const [infoSubTab, setInfoSubTab] = useState<'catches' | 'rank-rewards'>('catches');
  const [bgIndex, setBgIndex] = useState<number>(() =>
    Math.floor(Math.random() * CRICKET_BG_POOL.length)
  );
  const isFirstTabRender = useRef(true);

  useEffect(() => {
    if (isFirstTabRender.current) {
      isFirstTabRender.current = false;
      return;
    }
    setBgIndex((prev) => pickRandomCricketBgIndex(prev));
  }, [activeTab, infoSubTab]);

  const activeBackdrop = CRICKET_BG_POOL[bgIndex] ?? CRICKET_BG_POOL[0];
  const workspaceBackdrop =
    CRICKET_BG_POOL[(bgIndex + 3) % CRICKET_BG_POOL.length] ?? activeBackdrop;

  const selectedOrderItem =
    ALL_ORDER_ITEMS.find((item) => item.id === selectedItemId) ?? ALL_ORDER_ITEMS[0];

  return (
    <div id="top" className="animate-page-enter">
      {/* Corporate White Masthead with 75% Opacity Random Cricket Backdrop */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-12 sm:py-16">
        <div
          key={`hero-bg-${activeBackdrop.id}`}
          className="animate-bg-crossfade pointer-events-none absolute inset-0"
        >
          <img
            src={activeBackdrop.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover opacity-75 ${activeBackdrop.objectPositionClass}`}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-white/20"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#c2410c] uppercase">
              <CricketTrophyIcon className="h-4 w-4 text-[#ea580c]" />
              <span>CricStar Commercial Storefront</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.08]">
              Official Roles, Packs &amp;{' '}
              <span className="bg-gradient-to-r from-[#ff8c2b] via-[#ea580c] to-[#9a3412] bg-clip-text text-transparent">
                Signature Editions
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Browse Specials, Packs, Custom Non-Duo Cards, and Individual Base Editions. Confirm
              availability with a bot-perms staff member, scan the official QR code, and receive
              immediate delivery.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-200/90 pt-5 text-xs font-semibold text-slate-800">
              <span className="inline-flex items-center gap-2">
                <Coins className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <span>USD &amp; INR Dual Pricing</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <QrCode className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>Staff-Verified QR Checkout</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CricketBallIcon className="h-4 w-4 text-[#ea580c]" />
                <span>Immediate Reward Delivery</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Store Section (White Corporate Cards over 75% Opacity Random Cricket Background) */}
      <section
        id="store-workspace"
        className="relative scroll-mt-20 overflow-hidden bg-slate-50 py-12 sm:py-14"
      >
        <div
          key={`workspace-bg-${activeTab}-${infoSubTab}-${workspaceBackdrop.id}`}
          className="animate-bg-crossfade pointer-events-none absolute inset-0"
        >
          <img
            src={workspaceBackdrop.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover opacity-75 ${workspaceBackdrop.objectPositionClass}`}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/25"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* ================================================================
              TAB 1: SPECIALS (Premium Role & Ambassador Role)
              ================================================================ */}
          {activeTab === 'specials' && (
            <div role="tabpanel" aria-label="Specials" className="animate-page-enter">
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 px-6 py-5 shadow-sm backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#c2410c] uppercase">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>VIP &amp; Ambassador Tiers</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  Special Roles
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Choose between Premium Role perks and full Ambassador Role benefits.
                </p>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-2">
                {SPECIAL_ROLES.map((role) => {
                  const isAmbassador = role.id === 'ambassador-role';
                  return (
                    <article
                      key={role.id}
                      className="gradient-border-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6"
                    >
                      <div>
                        {/* Reserved Space for Role Artwork */}
                        <StoreImageSlot
                          src={role.imageSrc}
                          alt={role.imageAlt}
                          slotLabel={`${role.name} Image`}
                          aspectClass="aspect-[16/9]"
                        />

                        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#c2410c] uppercase">
                              {isAmbassador ? (
                                <Flame className="h-3.5 w-3.5 text-[#ea580c]" aria-hidden="true" />
                              ) : (
                                <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                              )}
                              <span>{role.subtitle}</span>
                            </p>
                            <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                              {role.name}
                            </h3>
                          </div>

                          <div className="text-left sm:text-right">
                            <div className="font-scoreboard text-2xl font-bold text-[#c2410c] tabular-nums">
                              {role.priceUsd}
                            </div>
                            <div className="font-scoreboard text-sm font-semibold text-slate-600 tabular-nums">
                              {role.priceInr}
                            </div>
                          </div>
                        </div>

                        {role.priceNote && (
                          <p className="mt-2 text-xs font-semibold text-amber-700">
                            {role.priceNote}
                          </p>
                        )}

                        <ul className="mt-5 grid gap-2.5 border-t border-slate-200 pt-5 text-sm text-slate-700">
                          {role.perks.map((perk) => (
                            <li key={perk} className="flex items-start gap-2.5">
                              {renderRolePerkIcon(perk)}
                              <span>{perk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 border-t border-slate-200 pt-5">
                        <button
                          type="button"
                          onClick={(e) => onProceedToPayment(role.id, e.clientX, e.clientY)}
                          className="btn-cricstar-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap"
                        >
                          <span>Buy {role.name}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 2: PACKS (Legendary Pack & Catcher Pack x10)
              ================================================================ */}
          {activeTab === 'packs' && (
            <div role="tabpanel" aria-label="Packs" className="animate-page-enter">
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 px-6 py-5 shadow-sm backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#c2410c] uppercase">
                  <Package className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Collector Pack Drops</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  Card Packs
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Official pack tiers with listed rating pools and dual INR / USD pricing.
                </p>
              </div>

              <div className="mt-8 space-y-6">
                {PACK_PRODUCTS.map((pack) => {
                  const isLegendary = pack.id === 'legendary-pack';
                  return (
                    <article
                      key={pack.id}
                      className="gradient-border-card group overflow-hidden rounded-2xl p-6"
                    >
                      <div className="grid items-center gap-6 md:grid-cols-12">
                        <div className="md:col-span-5">
                          <StoreImageSlot
                            src={pack.imageSrc}
                            alt={pack.imageAlt}
                            slotLabel={`${pack.name} Image`}
                            aspectClass="aspect-[4/3]"
                          />
                        </div>

                        <div className="flex flex-col justify-between md:col-span-7">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                              <span className="inline-flex items-center gap-1.5 font-bold text-[#c2410c]">
                                {isLegendary ? (
                                  <CricketTrophyIcon className="h-4 w-4 text-amber-600" />
                                ) : (
                                  <CricketGlovesIcon className="h-4 w-4 text-[#ea580c]" />
                                )}
                                <span>Packs</span>
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-scoreboard inline-flex items-center gap-1 font-semibold text-sky-700 tabular-nums">
                                <ScoreboardIcon className="h-3.5 w-3.5" />
                                <span>Rating {pack.ratingRange}</span>
                              </span>
                            </div>

                            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                              <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                                {pack.name}
                              </h3>
                              <div className="flex items-baseline gap-3">
                                <span className="font-scoreboard text-2xl font-bold text-[#c2410c] tabular-nums">
                                  {pack.priceInr}
                                </span>
                                <span aria-hidden="true" className="text-slate-400">
                                  /
                                </span>
                                <span className="font-scoreboard text-xl font-bold text-slate-900 tabular-nums">
                                  {pack.priceUsd}
                                </span>
                              </div>
                            </div>

                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                              {pack.description}
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
                              <div className="flex items-start gap-2.5">
                                <ScoreboardIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                                <div>
                                  <div className="text-xs text-slate-500">Rating Range</div>
                                  <div className="font-scoreboard mt-0.5 font-bold text-slate-900 tabular-nums">
                                    {pack.ratingRange}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-start gap-2.5">
                                <Coins
                                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                                  aria-hidden="true"
                                />
                                <div>
                                  <div className="text-xs text-slate-500">Price (INR / USD)</div>
                                  <div className="font-scoreboard mt-0.5 font-bold text-[#c2410c] tabular-nums">
                                    {pack.priceInr} · {pack.priceUsd}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-6">
                            <button
                              type="button"
                              onClick={(e) => onProceedToPayment(pack.id, e.clientX, e.clientY)}
                              className="btn-cricstar-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap"
                            >
                              <span>Purchase {pack.name}</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 3: CUSTOM CARDS (Only customised cards, Non-Duo)
              ================================================================ */}
          {activeTab === 'custom-cards' && (
            <div role="tabpanel" aria-label="Custom Cards" className="animate-page-enter">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/90 px-6 py-5 shadow-sm backdrop-blur-md sm:flex-row sm:items-end">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#c2410c] uppercase">
                    <CricketBatIcon className="h-3.5 w-3.5" />
                    <span>Tailored Card Editions</span>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                    Custom Cards
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#c2410c]">
                    Only customised cards can be bought from here.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-700 uppercase">
                  <CricketHelmetIcon className="h-4 w-4 text-[#ea580c]" />
                  <span>Non-Duo Editions Only</span>
                </span>
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {CUSTOM_CARD_PRODUCTS.map((custom) => (
                  <article
                    key={custom.id}
                    className="gradient-border-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6"
                  >
                    <div>
                      <StoreImageSlot
                        src={custom.imageSrc}
                        alt={custom.imageAlt}
                        slotLabel={`${custom.name} Image`}
                        aspectClass="aspect-[4/3]"
                      />

                      <div className="mt-6 flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <span className="inline-flex items-center gap-1 font-bold text-[#c2410c]">
                              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                              Customised
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-slate-900">
                              {custom.editionType}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
                            {custom.name}
                          </h3>
                        </div>

                        <div className="font-scoreboard text-3xl font-bold text-[#c2410c] tabular-nums">
                          {custom.priceUsd}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {custom.description}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
                        <div className="flex items-start gap-2.5">
                          <CricketBatIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" />
                          <div>
                            <div className="text-xs text-slate-500">Card Tier</div>
                            <div className="font-scoreboard mt-0.5 font-bold text-slate-900 tabular-nums">
                              {custom.ratingTier} Custom
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <CricketHelmetIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <div>
                            <div className="text-xs text-slate-500">Format</div>
                            <div className="mt-0.5 font-bold text-emerald-700">
                              {custom.editionType}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 border-t border-slate-200 pt-5">
                      <button
                        type="button"
                        onClick={(e) => onProceedToPayment(custom.id, e.clientX, e.clientY)}
                        className="btn-cricstar-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap"
                      >
                        <span>Order {custom.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 4: CARDS (Signature Card, 0.05 Base, 0.01 Base)
              ================================================================ */}
          {activeTab === 'cards' && (
            <div role="tabpanel" aria-label="Cards" className="animate-page-enter">
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 px-6 py-5 shadow-sm backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#c2410c] uppercase">
                  <CricketBallIcon className="h-3.5 w-3.5" />
                  <span>Direct Card Editions</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  Individual Cards
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Direct purchases for Signature Cards and 0.05 / 0.01 Base Cards.
                </p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {CARD_PRODUCTS.map((card) => (
                  <article
                    key={card.id}
                    className="gradient-border-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6"
                  >
                    <div>
                      <StoreImageSlot
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        slotLabel={`${card.name} Image`}
                        aspectClass="aspect-[4/3]"
                      />

                      <div className="mt-5">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#c2410c] uppercase">
                          {renderCardTierIcon(card.id)}
                          <span>{card.tierLabel}</span>
                        </div>
                        <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                          {card.name}
                        </h3>

                        <div className="mt-3 flex items-baseline gap-2.5">
                          <span className="font-scoreboard text-2xl font-bold text-[#c2410c] tabular-nums">
                            {card.priceInr}
                          </span>
                          <span aria-hidden="true" className="text-slate-400">
                            /
                          </span>
                          <span className="font-scoreboard text-lg font-bold text-slate-900 tabular-nums">
                            {card.priceUsd}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-200 pt-5">
                      <button
                        type="button"
                        onClick={(e) => onProceedToPayment(card.id, e.clientX, e.clientY)}
                        className="btn-cricstar-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold whitespace-nowrap"
                      >
                        <span>Buy {card.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 5: PAYMENT (QR First, Rules Directly Below)
              ================================================================ */}
          {activeTab === 'payment' && (
            <div role="tabpanel" aria-label="Payment" className="animate-page-enter">
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 px-6 py-5 shadow-sm backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#c2410c] uppercase">
                  <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Staff-Verified QR Checkout</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  Payment &amp; Verification
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Follow the payment rules below before scanning the QR code and opening your
                  ticket.
                </p>
              </div>

              <div className="mt-8 space-y-6">
                {/* FIRST: Official Payment QR Code + Selected Item */}
                <div className="gradient-border-card rounded-2xl p-6 sm:p-8">
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    <div className="text-center lg:col-span-5">
                      <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#c2410c] uppercase">
                        <QrCode className="h-4 w-4" aria-hidden="true" />
                        <span>Step 1 · Scan to Purchase</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                        Official Payment QR Code
                      </h3>
                      <div className="mt-5">
                        <StoreImageSlot
                          variant="qr"
                          aspectClass="aspect-square"
                          src={PAYMENT_QR_CONFIG.imageSrc}
                          alt={PAYMENT_QR_CONFIG.imageAlt}
                          slotLabel="Payment QR Code"
                        />
                      </div>
                    </div>

                    <div className="space-y-5 lg:col-span-7">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <QrCode className="h-5 w-5 text-[#ea580c]" aria-hidden="true" />
                          <h3 className="font-display text-xl font-bold text-slate-900">
                            Selected Order Summary
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          Confirm availability with a bot-perms staff member using{' '}
                          <span className="font-bold text-slate-900">Open Ticket</span> in the top
                          navigation bar, scan the QR code, and share your screenshot for immediate
                          rewards.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="payment-item-select"
                          className="block text-xs font-bold tracking-wider text-slate-700 uppercase"
                        >
                          Selected Store Item
                        </label>
                        <select
                          id="payment-item-select"
                          value={selectedOrderItem.id}
                          onChange={(e) => onSelectItemId(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#ea580c] focus:outline-none"
                        >
                          {ALL_ORDER_ITEMS.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.category} · {item.name} — {item.priceSummary}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                        <p className="font-bold text-slate-900">
                          Selected: {selectedOrderItem.name} ({selectedOrderItem.priceSummary})
                        </p>
                        <p className="mt-1">
                          Always message a staff member with bot perms before scanning and sending
                          payment.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECOND: Rules for Payment */}
                <div className="gradient-border-card rounded-2xl p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-[#ea580c]" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Rules for Payment
                    </h3>
                  </div>

                  <ol className="mt-5 grid gap-4 md:grid-cols-2">
                    {PAYMENT_RULES.map((rule) => (
                      <li
                        key={rule.step}
                        className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <span className="font-scoreboard flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#ffc266] via-[#ff7b1c] to-[#b83b00] text-xs font-bold text-slate-950 tabular-nums">
                          {rule.step}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                            {renderPaymentRuleIcon(rule.step)}
                            <span>{rule.title}</span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {rule.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 6: INFO (Catches & Rank Rewards — Informational Only, No Buy Options)
              ================================================================ */}
          {activeTab === 'info' && (
            <div role="tabpanel" aria-label="Rewards Info" className="animate-page-enter">
              <div className="rounded-2xl border border-slate-200/90 bg-white/90 px-6 py-5 shadow-sm backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#c2410c] uppercase">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Milestone Rewards Guide</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  Rewards Info
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Earned rewards for total catches and rank progression—informational reference
                  only.
                </p>
              </div>

              {/* Prominent, High-Visibility 2-Column Sub-Tab Switcher */}
              <div
                role="tablist"
                aria-label="Rewards info categories"
                className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-2 shadow-sm backdrop-blur-md sm:grid-cols-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={infoSubTab === 'catches'}
                  onClick={() => setInfoSubTab('catches')}
                  className={`flex min-h-16 items-center gap-4 rounded-xl px-5 py-3.5 text-left transition-all duration-150 ${
                    infoSubTab === 'catches'
                      ? 'bg-gradient-to-r from-[#ffc266] via-[#ff7b1c] to-[#c94000] text-slate-950 shadow-md'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 hover:border-[#ea580c]/50 hover:bg-orange-50/40'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      infoSubTab === 'catches'
                        ? 'bg-white/40 text-slate-950'
                        : 'border border-orange-200 bg-orange-50 text-[#ea580c]'
                    }`}
                  >
                    <CricketBallIcon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base font-bold sm:text-lg">
                      1. Catches Rewards
                    </span>
                    <span
                      className={`block text-xs ${
                        infoSubTab === 'catches'
                          ? 'font-semibold text-slate-900/80'
                          : 'text-slate-500'
                      }`}
                    >
                      2k, 3k, 4k, 10k, 15k &amp; 20k catch milestones
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={infoSubTab === 'rank-rewards'}
                  onClick={() => setInfoSubTab('rank-rewards')}
                  className={`flex min-h-16 items-center gap-4 rounded-xl px-5 py-3.5 text-left transition-all duration-150 ${
                    infoSubTab === 'rank-rewards'
                      ? 'bg-gradient-to-r from-[#ffc266] via-[#ff7b1c] to-[#c94000] text-slate-950 shadow-md'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 hover:border-[#ea580c]/50 hover:bg-orange-50/40'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      infoSubTab === 'rank-rewards'
                        ? 'bg-white/40 text-slate-950'
                        : 'border border-orange-200 bg-orange-50 text-[#ea580c]'
                    }`}
                  >
                    <CricketTrophyIcon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base font-bold sm:text-lg">
                      2. Rank Rewards
                    </span>
                    <span
                      className={`block text-xs ${
                        infoSubTab === 'rank-rewards'
                          ? 'font-semibold text-slate-900/80'
                          : 'text-slate-500'
                      }`}
                    >
                      11 competitive tiers from Rookie to G.O.A.T
                    </span>
                  </span>
                </button>
              </div>

              {/* Sub-tab 1: Catches */}
              {infoSubTab === 'catches' && (
                <div
                  role="tabpanel"
                  aria-label="Catches Rewards"
                  className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 animate-page-enter"
                >
                  {CATCH_MILESTONE_REWARDS.map((entry, idx) => {
                    const isHighTier = idx >= 3;
                    return (
                      <article
                        key={entry.id}
                        className="gradient-border-card flex flex-col justify-between rounded-2xl p-5"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <div className="inline-flex items-center gap-1.5 font-scoreboard text-xs font-bold tracking-wider text-[#c2410c] uppercase">
                              {isHighTier ? (
                                <CricketTrophyIcon className="h-3.5 w-3.5" />
                              ) : (
                                <CricketBallIcon className="h-3.5 w-3.5" />
                              )}
                              <span>Milestone</span>
                            </div>
                            <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
                              {entry.milestone}
                            </h3>
                          </div>

                          <StoreImageSlot
                            compact
                            src={entry.imageSrc}
                            alt={entry.imageAlt}
                            slotLabel="Reward"
                            aspectClass="h-20 w-24"
                          />
                        </div>

                        <div className="mt-4 border-t border-slate-200 pt-3.5">
                          <div className="flex items-start gap-2">
                            <Gift
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]"
                              aria-hidden="true"
                            />
                            <p className="text-base font-bold text-[#c2410c]">{entry.reward}</p>
                          </div>
                          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                            <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                            <span>{entry.conditionNote}</span>
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Sub-tab 2: Rank Rewards */}
              {infoSubTab === 'rank-rewards' && (
                <div
                  role="tabpanel"
                  aria-label="Rank Rewards"
                  className="mt-8 grid gap-4 md:grid-cols-2 animate-page-enter"
                >
                  {RANK_MILESTONE_REWARDS.map((tier) => (
                    <article
                      key={tier.id}
                      className={`gradient-border-card flex items-center justify-between gap-4 rounded-2xl p-5 ${
                        tier.id === 'goat' ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3.5">
                        <div className="flex flex-col items-center gap-1">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              tier.highlight
                                ? 'bg-gradient-to-br from-[#ffc266] via-[#ff7b1c] to-[#b83b00] text-slate-950'
                                : 'border border-orange-200 bg-orange-50 text-[#ea580c]'
                            }`}
                          >
                            {renderRankIcon(tier.id)}
                          </span>
                          <span className="font-scoreboard text-[10px] font-bold text-slate-500 tabular-nums">
                            {tier.step}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg font-bold text-slate-900">
                              {tier.rankName}
                            </h3>
                            {tier.id === 'goat' && (
                              <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#c2410c] uppercase">
                                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Top Rank</span>
                              </span>
                            )}
                          </div>
                          <div className="mt-1.5 flex items-start gap-2">
                            <Gift
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]"
                              aria-hidden="true"
                            />
                            <p className="text-sm font-medium text-slate-700">{tier.reward}</p>
                          </div>
                        </div>
                      </div>

                      <StoreImageSlot
                        compact
                        src={tier.imageSrc}
                        alt={tier.imageAlt}
                        slotLabel="Rank"
                        aspectClass="h-20 w-20 sm:h-24 sm:w-24"
                      />
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
