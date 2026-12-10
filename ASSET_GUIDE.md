# CricStar Store Asset & Image Slot Guide

## 1. CricStar Logo
- Active transparent logo file: `public/assets/aistudio/Screenshot_2026-11-15_191938-removebg-preview_5f63b99a.png`
- Served at: `/assets/aistudio/Screenshot_2026-11-15_191938-removebg-preview_5f63b99a.png`
- Configured in `src/data/cricstarData.ts` (`BRAND_CONFIG.logoSrc`).

## 2. Store Product & Payment QR Image Slots
Create the folder `public/images/store/` and drop your images using these exact filenames:

### Specials Tab
- `public/assets/aistudio/Gemini_Generated_Image_je8slpje8slpje8s_3b98fe96.png` (active Premium Role image)
- `public/assets/aistudio/Gemini_Generated_Image_uraddkuraddkurad_7f00902a.png` (active Ambassador Role image)

### Packs Tab
- `/assets/aistudio/image_2c0fb5ea.png` (active Legendary Pack image)
- `/assets/aistudio/image_42f48d11.png` (active Catcher Pack x10 image)

### Custom Cards Tab
- `/assets/aistudio/image_0a5cbf3d.png` (active 0.1 Custom Card image)
- `/assets/aistudio/image_345268e8.png` (active 1.0 Custom Card image)

### Cards Tab
- `/assets/aistudio/image_df5e12af.png` (active Signature Card image)
- `/assets/aistudio/image_90fc8d3b.png` (active 0.05 Base Card Choice image)
- `/assets/aistudio/image_32f6467a.png` (active 0.01 Base Card Choice image)

### Payment Tab (QR Code)
- `public/images/store/payment-qr.png`

## 3. Info Tab Compact Thumbnail Slots
Create the folder `public/images/info/` and drop compact square/badge thumbnails using these filenames:

### Catches Rewards Sub-Tab
- `public/images/info/catch-2k.png`
- `public/images/info/catch-3k.png`
- `public/images/info/catch-4k.png`
- `public/images/info/catch-10k.png`
- `public/images/info/catch-15k.png`
- `public/images/info/catch-20k.png`

### Rank Rewards Sub-Tab
- `public/images/info/rank-rookie.png`
- `public/images/info/rank-beginner.png`
- `public/images/info/rank-uncapped.png`
- `public/images/info/rank-capped.png`
- `public/images/info/rank-world-class.png`
- `public/images/info/rank-marquee.png`
- `public/images/info/rank-legends.png`
- `public/images/info/rank-eternal-legends.png`
- `public/images/info/rank-emperor.png`
- `public/images/info/rank-hall-of-fame.png`
- `public/images/info/rank-goat.png`

Until a file is placed at any path above, `src/components/StoreImageSlot.tsx` automatically renders a styled container showing the slot label and exact filename path.

## 4. Ticket & Support URL
Edit `BRAND_CONFIG.ticketUrl` and `BRAND_CONFIG.supportUrl` in `src/data/cricstarData.ts` to point directly to your Discord ticket channel or server invite.
