/**
 * ============================================================================
 * CRICSTAR OFFICIAL STORE DATA & CONFIGURATION
 * ============================================================================
 * Store Tabs: Specials | Packs | Custom Cards | Cards | Payment
 *
 * IMAGE SLOTS:
 *   Drop product images & QR code image into /public/images/store/ using the
 *   exact filenames below. Each slot renders a styled fallback frame until your
 *   image asset is added.
 *
 * LOGO ASSET:
 *   /public/assets/aistudio/Screenshot_2026-11-15_191938-removebg-preview_5f63b99a.png
 * ============================================================================
 */

export type StoreTabId = 'specials' | 'packs' | 'custom-cards' | 'cards' | 'payment' | 'info';

export const STORE_TABS: { id: StoreTabId; label: string; shortDesc: string }[] = [
  { id: 'specials', label: 'Specials', shortDesc: 'Premium & Ambassador roles' },
  { id: 'packs', label: 'Packs', shortDesc: 'Legendary & Catcher bundles' },
  { id: 'custom-cards', label: 'Custom Cards', shortDesc: 'Customised Non-Duo editions' },
  { id: 'cards', label: 'Cards', shortDesc: 'Signature & Base cards' },
  { id: 'payment', label: 'Payment', shortDesc: 'QR checkout & Open Ticket' },
  { id: 'info', label: 'Info', shortDesc: 'Catches & Rank rewards' },
];

export const BRAND_CONFIG = {
  name: 'CricStar',
  storeTitle: 'CricStar Official Store',
  logoSrc: '/assets/aistudio/Screenshot_2026-11-15_191938-removebg-preview_5f63b99a.png',
  logoAlt: 'CricStar official crest logo',
  // Replace with your real Discord support server / ticket channel URL:
  supportUrl: 'https://discord.gg/cricstar-support',
  ticketUrl: 'https://discord.gg/cricstar-support',
};

export const TICKER_ITEMS = [
  { tag: 'SPECIALS', text: 'Premium Role ($1.50 / ₹150) & Ambassador Role ($6.50 / ₹650)', tone: 'gold' },
  { tag: 'PACKS', text: 'Legendary Pack (0.08 - 0.01) & Catcher Pack x10 available', tone: 'red' },
  { tag: 'CUSTOM', text: '0.1 & 1.0 Non-Duo Customised Cards open for orders', tone: 'blue' },
  { tag: 'PAYMENT', text: 'Contact bot-perms staff, scan QR, and share screenshot via Ticket', tone: 'green' },
] as const;

export interface SpecialRoleProduct {
  id: string;
  name: string;
  subtitle: string;
  priceUsd: string;
  priceInr: string;
  priceNote?: string;
  perks: string[];
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export const SPECIAL_ROLES: SpecialRoleProduct[] = [
  {
    id: 'premium-role',
    name: 'Premium Role',
    subtitle: 'Premium Perks',
    priceUsd: '$1.50',
    priceInr: '150 INR',
    perks: [
      'Exclusive Premium role',
      'Access to Premium-only channels',
      'Premium bot features',
      'Premium-only giveaways & rewards',
      'Premium-only announcements',
      'Claim Special Premium Cards with special stats',
      'Future Premium perks & benefits',
    ],
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_je8slpje8slpje8s_3b98fe96.png',
    imageAlt: 'CricStar Premium Role promotional artwork',
  },
  {
    id: 'ambassador-role',
    name: 'Ambassador Role',
    subtitle: 'Ambassador Perks',
    priceUsd: '$6.50',
    priceInr: '650 INR',
    featured: true,
    perks: [
      'Exclusive Ambassador role',
      'Free Exclusive Cards (Premium / Signature)',
      'Includes Premium benefits',
      'Access to Ambassador-only channels',
      'Exclusive Ambassador giveaways',
      'Early access to new features',
      'Special role of your colour choice & name',
      'Ambassador-only announcements',
      'Exclusive community opportunities',
      'Future Ambassador-exclusive perks',
      '500 currency every week',
    ],
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_uraddkuraddkurad_7f00902a.png',
    imageAlt: 'CricStar Ambassador Role promotional artwork',
  },
];

export interface PackProduct {
  id: string;
  name: string;
  ratingRange: string;
  priceInr: string;
  priceUsd: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export const PACK_PRODUCTS: PackProduct[] = [
  {
    id: 'legendary-pack',
    name: 'Legendary Pack',
    ratingRange: '0.08 - 0.01',
    priceInr: '115 INR',
    priceUsd: '$1.20',
    description: 'High-tier collector pack engineered for ultra-low rating pulls between 0.08 and 0.01.',
    imageSrc: '/assets/aistudio/image_2c0fb5ea.png',
    imageAlt: 'CricStar Legendary Pack promotional artwork',
    featured: true,
  },
  {
    id: 'catcher-pack-x10',
    name: 'Catcher Pack x10',
    ratingRange: '0.8 - 0.2',
    priceInr: '95 INR',
    priceUsd: '$1.00',
    description: 'Ten-pack collector bundle offering balanced card pulls rated from 0.8 down to 0.2.',
    imageSrc: '/assets/aistudio/image_42f48d11.png',
    imageAlt: 'CricStar Catcher Pack x10 promotional artwork',
  },
];

export interface CustomCardProduct {
  id: string;
  name: string;
  editionType: 'Non-Duo';
  ratingTier: string;
  priceUsd: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export const CUSTOM_CARD_PRODUCTS: CustomCardProduct[] = [
  {
    id: 'custom-card-01',
    name: '0.1 Custom Card',
    editionType: 'Non-Duo',
    ratingTier: '0.1',
    priceUsd: '$4.00',
    description: 'Bespoke single-player customised 0.1 card crafted to your specifications.',
    imageSrc: '/assets/aistudio/image_0a5cbf3d.png',
    imageAlt: 'CricStar 0.1 Custom Non-Duo Card promotional artwork',
    featured: true,
  },
  {
    id: 'custom-card-10',
    name: '1.0 Custom Card',
    editionType: 'Non-Duo',
    ratingTier: '1.0',
    priceUsd: '$1.00',
    description: 'Accessible single-player customised 1.0 edition tailored with your chosen details.',
    imageSrc: '/assets/aistudio/image_345268e8.png',
    imageAlt: 'CricStar 1.0 Custom Non-Duo Card promotional artwork',
  },
];

export interface CardProduct {
  id: string;
  name: string;
  tierLabel: string;
  priceInr: string;
  priceUsd: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export const CARD_PRODUCTS: CardProduct[] = [
  {
    id: 'signature-card',
    name: 'Signature Card',
    tierLabel: 'Signature Edition',
    priceInr: '200 INR',
    priceUsd: '$2.00',
    description: 'Official Signature Edition cricketer card featuring exclusive collector styling.',
    imageSrc: '/assets/aistudio/image_df5e12af.png',
    imageAlt: 'CricStar Signature Card promotional artwork',
    featured: true,
  },
  {
    id: 'base-card-005',
    name: '0.05 Base Card (Choice)',
    tierLabel: '0.05 Base',
    priceInr: '65 INR',
    priceUsd: '$0.65',
    description: 'Direct purchase 0.05 Base tier cricketer card of choice for squad upgrades.',
    imageSrc: '/assets/aistudio/image_90fc8d3b.png',
    imageAlt: 'CricStar 0.05 Base Card (Choice) promotional artwork',
  },
  {
    id: 'base-card-001',
    name: '0.01 Base Card (Choice)',
    tierLabel: '0.01 Base',
    priceInr: '300 INR',
    priceUsd: '$3.00',
    description: 'Top-tier 0.01 Base rarity card of choice built for premier collectors.',
    imageSrc: '/assets/aistudio/image_32f6467a.png',
    imageAlt: 'CricStar 0.01 Base Card (Choice) promotional artwork',
    featured: true,
  },
];

export interface SelectableOrderItem {
  id: string;
  category: string;
  name: string;
  priceSummary: string;
}

export const ALL_ORDER_ITEMS: SelectableOrderItem[] = [
  ...SPECIAL_ROLES.map((r) => ({
    id: r.id,
    category: 'Specials',
    name: r.name,
    priceSummary: `${r.priceUsd} / ${r.priceInr}`,
  })),
  ...PACK_PRODUCTS.map((p) => ({
    id: p.id,
    category: 'Packs',
    name: `${p.name} (${p.ratingRange})`,
    priceSummary: `${p.priceInr} / ${p.priceUsd}`,
  })),
  ...CUSTOM_CARD_PRODUCTS.map((c) => ({
    id: c.id,
    category: 'Custom Cards',
    name: `${c.name} (${c.editionType})`,
    priceSummary: c.priceUsd,
  })),
  ...CARD_PRODUCTS.map((c) => ({
    id: c.id,
    category: 'Cards',
    name: c.name,
    priceSummary: `${c.priceInr} / ${c.priceUsd}`,
  })),
];

export const PAYMENT_RULES = [
  {
    step: '01',
    title: 'Contact Bot-Perms Staff First',
    detail:
      'For buying any item, first contact any staff member with bot perms. After their successful response, you can purchase what you want.',
  },
  {
    step: '02',
    title: 'Scan the Payment QR Code',
    detail: 'To purchase, scan the QR code shown here.',
  },
  {
    step: '03',
    title: 'Share Payment Screenshot',
    detail:
      'Share the screenshot with the bot-perms staff member you discussed your purchase with.',
  },
  {
    step: '04',
    title: 'Immediate Reward Delivery',
    detail: 'Rewards will be granted immediately after confirmation.',
  },
] as const;

export const PAYMENT_QR_CONFIG = {
  imageSrc: '/images/store/payment-qr.png',
  imageAlt: 'CricStar Store Official Payment QR Code',
};

export interface CatchRewardMilestone {
  id: string;
  milestone: string;
  reward: string;
  conditionNote: string;
  imageSrc: string;
  imageAlt: string;
}

export const CATCH_MILESTONE_REWARDS: CatchRewardMilestone[] = [
  {
    id: '2k-catches',
    milestone: '2k Catches',
    reward: '0.08 Card',
    conditionNote: 'Non-unobtainable (non unob)',
    imageSrc: '/assets/aistudio/image_5748e9e0.png',
    imageAlt: '2k Catches milestone reward image',
  },
  {
    id: '3k-catches',
    milestone: '3k Catches',
    reward: '1x Legendary Pack + 0.05 Card',
    conditionNote: 'Non-unobtainable (non unob)',
    imageSrc: '/assets/aistudio/image_3a741fa7.png',
    imageAlt: '3k Catches milestone reward image',
  },
  {
    id: '4k-catches',
    milestone: '4k Catches',
    reward: '2x Legendary Pack + 0.03 Card',
    conditionNote: 'Non-unobtainable (non unob)',
    imageSrc: '/assets/aistudio/image_9d484b92.png',
    imageAlt: '4k Catches milestone reward image',
  },
  {
    id: '10k-catches',
    milestone: '10k Catches',
    reward: '0.01 Card of Choice',
    conditionNote: 'Obtainable only',
    imageSrc: '/images/info/catch-10k.png',
    imageAlt: '10k Catches milestone reward image',
  },
  {
    id: '15k-catches',
    milestone: '15k Catches',
    reward: '0.01 Card of Choice',
    conditionNote: 'Obtainable only',
    imageSrc: '/images/info/catch-15k.png',
    imageAlt: '15k Catches milestone reward image',
  },
  {
    id: '20k-catches',
    milestone: '20k Catches',
    reward: '0.01 Card of Choice',
    conditionNote: 'Obtainable only',
    imageSrc: '/images/info/catch-20k.png',
    imageAlt: '20k Catches milestone reward image',
  },
];

export interface RankRewardTier {
  id: string;
  step: string;
  rankName: string;
  reward: string;
  highlight?: boolean;
  imageSrc: string;
  imageAlt: string;
}

export const RANK_MILESTONE_REWARDS: RankRewardTier[] = [
  {
    id: 'rookie',
    step: '01',
    rankName: 'Rookie',
    reward: '1.0 card of choice',
    imageSrc: '/assets/aistudio/image_5c7a85b9.png',
    imageAlt: 'Rookie rank reward badge',
  },
  {
    id: 'beginner',
    step: '02',
    rankName: 'Beginner',
    reward: '2x 1.0',
    imageSrc: '/assets/aistudio/image_ad67e452_2357409a.png',
    imageAlt: 'Beginner rank reward badge',
  },
  {
    id: 'uncapped',
    step: '03',
    rankName: 'Uncapped',
    reward: '1 Catcher Pack + 1.0',
    imageSrc: '/assets/aistudio/image_76d7917d.png',
    imageAlt: 'Uncapped rank reward badge',
  },
  {
    id: 'capped',
    step: '04',
    rankName: 'Capped',
    reward: '2 Catcher Pack + 1.0',
    imageSrc: '/assets/aistudio/image_fec0af19.png',
    imageAlt: 'Capped rank reward badge',
  },
  {
    id: 'world-class',
    step: '05',
    rankName: 'World Class',
    reward: '0.3 + Catcher Pack',
    imageSrc: '/assets/aistudio/image_c6a09f5e.png',
    imageAlt: 'World Class rank reward badge',
  },
  {
    id: 'marquee',
    step: '06',
    rankName: 'Marquee',
    reward: 'Any 0.3 of choice',
    imageSrc: '/assets/aistudio/image_1a349031.png',
    imageAlt: 'Marquee rank reward badge',
  },
  {
    id: 'legends',
    step: '07',
    rankName: 'Legends',
    reward: '1 Legendary Pack + 0.1 (unob)',
    imageSrc: '/assets/aistudio/image_b5834c27.png',
    imageAlt: 'Legends rank reward badge',
  },
  {
    id: 'eternal-legends',
    step: '08',
    rankName: 'Eternal Legends',
    reward: '1 Legendary Pack + any 0.05 (non unob)',
    imageSrc: '/assets/aistudio/image_4bfa6187.png',
    imageAlt: 'Eternal Legends rank reward badge',
  },
  {
    id: 'emperor',
    step: '09',
    rankName: 'Emperor',
    reward: '2 Legendary Packs + any 0.05 (obtainable) + 1 Premium Card of choice',
    highlight: true,
    imageSrc: '/assets/aistudio/image_6c825386.png',
    imageAlt: 'Emperor rank reward badge',
  },
  {
    id: 'hall-of-fame',
    step: '10',
    rankName: 'Hall of Fame',
    reward: '4 Legendary Packs + Premium Card (wheel) + 0.01 obtainable',
    highlight: true,
    imageSrc: '/assets/aistudio/image_f33dad76.png',
    imageAlt: 'Hall of Fame rank reward badge',
  },
  {
    id: 'goat',
    step: '11',
    rankName: 'G.O.A.T',
    reward: '0.1 Custom of own + 4 Legendary Packs + 2x 0.01',
    highlight: true,
    imageSrc: '/assets/aistudio/image_613d158b.png',
    imageAlt: 'G.O.A.T rank reward badge',
  },
];
