# CANTINA VIRTUAL — PROJECT STATUS

> Last updated: 2027-01-01
> This file reflects the exact production state. Update after every deploy.

---

## REPOSITORY

| Item | Value |
|------|-------|
| Repository | `Sinsuenos/CANTINA-VIRTUAL` on GitHub |
| Branch | `main` (single branch) |
| Workspace | `/home/z/my-project/` |
| Production URL | `https://cantina-virtual.vercel.app/` |
| Framework | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Deploy trigger | Git push to `main` auto-deploys via Vercel |
| Build command | `npm run build` (Turbopack) |

---

## LATEST COMMITS

| Commit ID | Description |
|------|-------------|
| `521be34` | docs: add product delivery and seasonal engine backlog |
| `5f1a2f4` | test: verify direct ChatGPT GitHub write access |
| `86a0945` | patch: Leave->Exit, 10% text size increase across landing/hub/sidebar |
| `cd56322` | asset: add MYFREECAMS 300x250 banner |
| `129358b` | feat: add MYFREECAMS card to Live Cams wing |
| `019018d` | fix: rename College x Harem -> Comix Harem, fix EN/ES i18n cross-contamination |
| `1596e53` | feat: add College x Harem cards + MANGA RPG banner to Games wing |
| `56cdac9` | feat: rename Video Games -> Games, scaffold MANGA RPG offer |
| `e4686f6` | feat: add Sext Panther as second offer in Paysites wing |
| `8cbc86c` | feat: replace first Fan Sites creator and standardize creator titles |
| `b7ac161` | fix: separate AI partner captions by locale |
| `bbfeba4` | fix: move AI partner titles above cards and captions below |
| `e443da0` | feat: add Candy AI male partner offer |
| `f6afaae` | feat: add Darlink AI Partners offer |
| `6671605` | fix: restore gay and transgender wing persistence and localization |
| `9c31de4` | feat(dating): add Vicky Milan dating offer card |
| `50db787` | fix: eliminate arrival horizontal shimmy |

---

## VERCEL PRODUCTION STATUS

- **Status:** Live / auto-deploy from `main`
- **Last verified:** 2026-08-11
- **Direct GitHub → Vercel deployment path:** Verified
- **Cache-bust:** This status-only commit intentionally triggers a fresh production deployment because the public alias was serving a stale CDN response despite the latest deployment being READY.

---

## PRODUCT / ENGINE BACKLOG

### Customer Delivery Experience
1. **Product lands cleanly after purchase** — customer should immediately see the newly purchased product, with no confusing requirement to delete or replace an older version manually.
2. **Version-safe delivery** — make updates additive/replacement-safe so customers always know which version is current and what changed.
3. **Clear customer handoff** — distinguish `Your Product`, `Latest Version`, `What's New`, and optional legacy files.
4. **Post-purchase continuity** — preserve the customer's access path when a product is updated.

### Seasonal / Event Engine
5. **Seasonal button** — one control for activating themed creative/event modes.
6. **Event factors must be modular** — support Christmas, Thanksgiving, July 4th, Halloween, Valentine's, cultural events, weekends, special promotions, and future custom events without rebuilding the product.
7. **Non-Christian seasonal coverage** — avoid designing the system around only Christmas/Christian holidays.
8. **Custom event mode** — allow a user to define a temporary event with name, dates, imagery, copy, and behavior.
9. **Event stacking / priority** — define what happens when multiple seasonal factors overlap.
10. **Preview before activation** — see the seasonal/event transformation before publishing it.
11. **Automatic start/end dates** — events can activate and deactivate without manual cleanup.
12. **Event history / restore** — revert to the previous configuration instantly.

### Ten Additional Differentiators To Research
13. **Audience mode** — adapt creative behavior by audience/use case.
14. **Locale mode** — coordinated language, imagery, cultural references, and formatting.
15. **Platform mode** — generate/adjust outputs for specific destinations and dimensions.
16. **Trend pulse** — optional current-event/trend input without allowing trends to override canonical facts.
17. **A/B mode** — generate controlled variants rather than random alternatives.
18. **Brand lock** — protect canonical voice, visual rules, facts, and forbidden elements.
19. **Asset intelligence** — identify which existing assets can be reused, refreshed, or retired.
20. **Campaign composer** — combine season + audience + platform + objective into one controlled build.
21. **Change log** — show exactly what the engine changed and why.
22. **One-click publish/export** — deliver the finished package in the format the customer actually needs.

### Competitive Rule
23. **Do not ship a feature merely because competitors have it.** Every new capability should answer: what customer friction does this remove, what new capability does it unlock, and why is our implementation harder to replace?

---

## WING STRUCTURE — CURRENT STATE

### 1. DATING (`dating`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|--------|------|---------------|------|
| 1 | Real Connections | `/dating-offer.png` | Default | `t.acust-7.com/.../3785/0?...` | EN + ES |
| 2 | ENJOY A DISCREET DATE | `/vicky-milan-dating.png` | Default | `t.crdtg3.com/.../4593/40617?...` | Title only (no desc) |

**Renderer:** `DatingRoom.tsx` (custom immersive)
**Background:** `/dating-room.jpg`
**Translation status:** Complete

### 2. LIVE CAMS (`live-cams`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|--------|------|---------------|------|
| 1 | (Camarada) | imglnkx GIF (hardcoded) | 3/2 | `t.camsk1.com/.../37445?...` | Banner only |
| 2 | (Jerkmate) | imglnkx JPG (hardcoded) | 3/2 | `t.mbjrkmms.com/.../8780/0?...` | Banner only |
| 3 | MYFREECAMS | `/myfreecams-300x250.png` | 300x250 | `t.amyfc.link/.../779/0?...` | Brand name (untranslated) |

**Renderer:** `LiveCamsRoom.tsx` (custom immersive, all 3 cards hardcoded)
**Background:** `/livecams-room.png`
**Translation status:** Complete (brand name never translated)
**Note:** Cards 1 and 2 are legacy 3/2 ratio. Card 3 is 300x250 with gold heading.

### 3. AI PARTNERS (`ai-companions`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|--------|------|---------------|------|
| 1 | GIRLFRIEND GPT | chatglm PNG | Default | `t.vlmai-1.com/.../10046/38605?...` | EN + ES |
| 2 | DARLINK AI | imglnkx PNG | 300x250 | `t.vlmai-1.com/.../10345/0?...` | EN + ES captions |
| 3 | CANDY AI MALE | imglnkx GIF | 300x250 | `t.vlmai-1.com/.../10022/37968?...` | EN + ES captions |

**Renderer:** `DistrictScene.tsx` generic with `[data-district="ai-companions"]` CSS overrides
**Background:** `/ai-partners-bg.png`
**Translation status:** Complete

### 4. FAN SITES (`fan-sites`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|--------|------|---------------|------|
| 1 | AMBER SANTORI | imglnkx PNG | 300x100 | `t.acust-9.com/.../10394/0?...` | Brand name only |
| 2 | TALIA ROSE | imglnkx PNG | 300x100 | `t.acust-9.com/.../10398/0?...` | Brand name only |
| 3 | MILA LERUE | imglnkx PNG | 300x100 | `t.acust-9.com/.../10395/0?...` | Brand name only |

**Renderer:** `DistrictScene.tsx` generic with `[data-district="fan-sites"]` CSS overrides
**Background:** `/fan-sites-bg.png`
**Translation status:** Complete (brand names never translated)
**Note:** 300x100 banners. Title above, no description.

### 5. PAY SITES (`pay-sites`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|-------|------|---------------|------|
| 1 | BELLESA PLUS | imglnkx JPEG | 300x250 | `t.bbwafx.com/.../7378?...` | Title only (no desc) |
| 2 | SEXT PANTHER | `/sext-panther-300x250.png` | 300x250 | `t.acust-9.com/.../9927/38131?...` | Brand name (untranslated) |

**Renderer:** `DistrictScene.tsx` generic with per-resident CSS (`[data-resident="sextpanther"]`)
**Background:** chatglm.cn hosted image
**Translation status:** Complete

### 6. GAY (`niche`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|--------|------|---------------|------|
| 1 | PREMIUM GAY ENTERTAINMENT | `/gay-offer.png` | Default | `t.acust-7.com/.../4080/0?...` | Title only (no desc) |

**Renderer:** `DistrictScene.tsx` generic
**Background:** `/gay-bg.png`
**Translation status:** Complete

### 7. GAMES (`gaming`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|-------|------|---------------|------|
| 1 | MANGA RPG | `/manga-rpg-300x250.png` | 300x250 | `t.acust-9.com/.../6621?...` | EN + ES desc |
| 2 | COMIX HAREM | `/CxH-SQ1-13_300x250_EN.gif` | 300x250 | `t.aagm.link/.../7930/27132?...` | EN + ES desc |
| 3 | COMIX HAREM | `/010679A_CXHR_18_ALL_EN_71_L.gif` | 300x250 | `t.aagm.link/.../7930/27132?...` | EN + ES desc |

**Renderer:** `DistrictScene.tsx` generic with per-resident CSS (`[data-resident="manga-rpg"]`, `[data-resident="comix-harem-1"]`, `[data-resident="comix-harem-2"]`)
**Background:** chatglm.cn hosted image
**Translation status:** Complete
**Pending:** Banner GIFs for Comix Harem cards 2 and 3 not yet uploaded to `/public/`.
**Note:** Cards 2 and 3 are the same affiliate offer with different creative variants.

### 8. TRANSGENDER (`our-mission`)

| # | Offer | Banner | Size | Affiliate URL | i18n |
|---|-------|-------|------|---------------|------|
| 1 | TRANS PORNSTAR HAREM | `/trans-offer.png` | Default | `t.mbagm.link/.../8663/0?...` | Title only (no desc) |

**Renderer:** `DistrictScene.tsx` generic
**Background:** `/trans-bg.jpg`
**Translation status:** Complete

---

## TOTAL AFFILIATE INVENTORY

| Wing | Active Offers |
|------|--------------:|
| Dating | 2 |
| Live Cams | 3 |
| AI Partners | 3 |
| Fan Sites | 3 |
| Pay Sites | 2 |
| GAY | 1 |
| Games | 3 |
| TRANSGENDER | 1 |
| **Total** | **18** |

---

## ENGINEERING DECISIONS

1. **Per-resident CSS via `data-resident` attribute** — Added to `EncounterCard.tsx` to allow per-card styling without per-district overrides. Used for SEXT PANTHER, MANGA RPG, COMIX HAREM.
2. **LiveCamsRoom remains hardcoded** — Cards are not data-driven. New cards added directly in JSX. MYFREECAMS uses `data-cam` attribute for CSS targeting.
3. **Empty descriptions hidden at component level** — `EncounterCard.tsx` conditionally renders description only when content exists.
4. **i18n cross-contamination fix** — Root cause was Spanish strings placed in EN block while ES block had no keys. Fixed by ensuring EN and ES blocks each have correct-language values for every key.
5. **"Video Games" renamed to "Games"** — Updated in `rooms.ts` (data), `i18n.tsx` (EN: "Games", ES: "Juegos"). All references eliminated.
6. **Fan Sites use 300x100 banners** — Exception to the 300x250 standard. Titled above, no body.

---

## KNOWN ISSUES / REMAINING WORK

1. **Sidebar spacing below TRANSGENDER icon** — Visual alignment issue in sidebar.
2. **CONTACT footer should email Christopher** — Compliance footer "Contact" link needs mailto.
3. **PRIVACY requests should email Christopher** — Privacy link needs mailto or page.
4. **DMCA requests should email Christopher** — No DMCA process exists yet.
5. **Copyright removal requests should email Christopher** — No process exists yet.
6. **Continue replacing remaining white offer headings with gold/amber** — Some older cards may still use default white text.
7. **Continue alternating bug fixes with new affiliate offers** — Cadence: fix, offer, fix, offer.
8. **Games wing: Comix Harem banner GIFs not uploaded** — `/CxH-SQ1-13_300x250_EN.gif` and `/010679A_CXHR_18_ALL_EN_71_L.gif` are missing from `/public/`.
9. **Prepare future CrakRevenue LiveCam API integration** — Pending approval.
10. **"BANG OTHER SUPERHER-HOES!"** — Potential future superhero-themed offer tagline. Status: Backlog only.

---

## PUBLIC ASSETS

```
public/
  ai-partners-bg.png
  cantina-arrival.png
  dating-offer.png
  dating-room.jpg
  fan-sites-bg.png
  gay-bg.png
  gay-offer.png
  hub-bg.png
  livecams-room.png
  logo.svg
  manga-rpg-300x250.png
  myfreecams-300x250.png
  robots.txt
  sext-panther-300x250.png
  trans-bg.jpg
  trans-offer.png
  vicky-milan-dating.png
```


## 2027-01-01 — Jerkmate Live and square campaign cards

- Corrected the twelfth wing name to **Jerkmate Live**. My Free Cams is not a Cantina wing and no My Free Cams widget is mounted.
- The twelfth hub tile keeps its camera icon and routes to /jerkmate-live after the age gate.
- The Jerkmate Live room now links to the existing Jerkmate affiliate landing page and uses the Jerkmate banner asset. No unrelated Streamate widget is embedded.
- Removed the incorrect MyFreeCamsRoom component and removed the former TransDate chat-head component.
- Reworked campaign placements as square cards with a title above the image and a description below. The title and description share the Cantina amber type treatment.
- TransDate remains on the TRANSGENDER wing. MenNation is on the GAY wing and links to its official destination, https://mennation.com/.
- The Nectar passport copy says **12 wings** and Jerkmate Live is included in the wing tracker.
- Production build and deployment verification pending.


## 2027-01-01 — Jerkmate Live spacing correction

- Confirmed the prior production deployment is READY on the canonical production alias.
- Corrected the remaining Jerkmate Live layout issue: reserve vertical space for the asynchronous 2-column × 7-row camera feed so GeneratePorn.ai, affiliate promotions, Nectar points, and progress content cannot appear immediately beneath the heading while the feed initializes.
- Increased the Jerkmate-only sidebar/content separation so the fixed sidebar cannot overlap the first camera listing; kept the sidebar compact and the feed centered.
- Promotions and Nectar widgets remain after the live-feed area, not above the title or feed.
- Production deployment verification pending.


## 2027-01-01 — Jerkmate Live simplified layout

- Removed GeneratePorn.ai, affiliate offer links, AI Companion promotion, Nectar points, Nectar progress teaser, and Nectar passport widget from Jerkmate Live entirely.
- Replaced the left vertical sidebar on Jerkmate Live with a fixed horizontal bottom navigation bar; other wings retain their normal sidebar.
- Jerkmate Live content now uses the full viewport width, with bottom space reserved for navigation.
- Kept the JERKMATE LIVE heading, 14-camera widget configuration, and butterflies.
- Production deployment verification pending.


## 2027-01-01 — Jerkmate Live camera feed mount fix

- Diagnosed why the 21-camera feed was absent: the third-party embed was loaded through Next.js `Script`, which can relocate the script away from the provider's expected mount element. The provider relies on its executing script's parent element to mount the feed.
- Changed Jerkmate Live to append the provider script directly inside the dedicated camera-widget container after client mount, preserving the supplied 3-column × 7-row (21 listing) configuration, branding, mascot, and reserved featured-model area.
- Removed the obsolete CSS rule that hid a direct child script in the widget container.
- GitHub commits: `7a766e0` (mount fix) and `f736563` (CSS cleanup). Vercel production verification pending.

## 2027-01-01 — Jerkmate Live route integration correction

- Root cause of the missing Jerkmate Live page content: the dedicated `JerkmateLiveRoom` component existed but `WingPage` never imported or rendered it. The route was still rendering the generic `DistrictScene`, so the robot, featured-model reserve, and live-feed mount were not on the page.
- Updated `WingPage` to render `JerkmateLiveRoom` only when the selected/displayed wing is `jerkmate-live`; all other wings continue using `DistrictScene`.
- The CrakRevenue widget URL is explicitly configured for **3 columns × 7 rows = 21 listings** (`cols=3`, `rows=7`, `number=21`).
- Preserved the JERK/MATE aqua-pink title, mascot, empty Featured Model reserve, butterflies, and compact bottom navigation. The Jerkmate page remains free of promo and Nectar blocks.
- GitHub fix commit: `2525484`. Vercel production verification pending.

## 2027-01-01 — Jerkmate Live widget settings refresh

- Applied the latest user-supplied CrakRevenue embed URL to the existing Jerkmate-only client-side mount.
- Confirmed the grid remains **3 columns × 7 rows = 21 listings** (`cols=3`, `rows=7`, `number=21`).
- Updated the provider skin to 3, card ratio to 1:1, magenta color filter, aqua 6px card borders, and the newly supplied token/API credentials.
- No other wing, widget, navigation, or page content was changed.
- GitHub component commit: `08a0106`. Vercel production deployment and route verification pending.


## 2027-01-01 — Jerkmate PPS widget URL correction

- Replaced the unresolved `{offer_url_id}` landing macro with the confirmed offer URL ID `32514` from the user's Jerkmate PPS tracking link.
- Applied the user's latest exact CrakRevenue widget configuration: Streamate, women, Hispanic, ages 20–29, skin 3, 250×250 iframe cards, **3 columns × 7 rows = 21 listings**, updated magenta filter, 1px aqua borders, English locale, and refreshed provider credentials.
- Change is limited to `JerkmateLiveRoom.tsx`; no other wing was modified.
- GitHub component commit: `5ab4139`. Vercel production and actual performer-feed verification pending.


## 2027-01-01 — Jerkmate widget script refreshed

- Replaced the Jerkmate Live embed URL with the user's latest supplied script exactly, including its `{offer_url_id}` landing macro, refreshed token, and English auto locale.
- Preserved the 3 × 7 = 21 listing layout, Streamate provider, audience filters, square cards, magenta filter, and aqua 1px borders.
- No other wing or page was changed.
- GitHub component commit: `6c935d3843a0546422febfbe8fb7f50b35fefd73`. Vercel Production and actual live-performer rendering verification pending.


## 2027-01-01 — Jerkmate landing ID resolved

- Replaced the unresolved literal `{offer_url_id}` macro in the CrakRevenue widget URL with the confirmed Jerkmate offer URL ID `32514` from the user's tracking link.
- Restored the explicit 250px × 250px iframe dimensions from the supplied embed settings.
- Kept the direct in-container script mount, 3 × 7 = 21 listings, filters, skin, and branding unchanged. No other wing was modified.
- GitHub component commit: `c2ab75b316b10288707dcc6d1f0cbb437c655979`. Production deployment and actual feed visibility verification pending.
