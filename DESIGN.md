# Last Minute Local (LML) — Design System

**Version:** 1.0  
**Date:** 2026-05-25  
**Purpose:** Brand and component reference for export into Stitch and Lovable

---

## 1. Brand Colours

### Primary Palette

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `brand-teal-500` | `#00A896` | rgb(0, 168, 150) | Primary buttons, active states, key CTAs |
| `brand-teal-600` | `#008F7F` | rgb(0, 143, 127) | Button hover / pressed state |
| `brand-teal-400` | `#33BBAD` | rgb(51, 187, 173) | Tinted backgrounds, selected chips |
| `brand-teal-100` | `#E0F7F5` | rgb(224, 247, 245) | Light backgrounds, input focus ring |
| `brand-green-500` | `#05C46B` | rgb(5, 196, 107) | Success states, "Go Live" confirm, redemption badge |
| `brand-green-100` | `#E6FAF1` | rgb(230, 250, 241) | Success background tints |

### Neutral Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `neutral-900` | `#111827` | Primary body text, headings |
| `neutral-700` | `#374151` | Secondary text, labels |
| `neutral-500` | `#6B7280` | Placeholder text, disabled labels |
| `neutral-300` | `#D1D5DB` | Borders, dividers, input strokes |
| `neutral-100` | `#F3F4F6` | Page backgrounds, card fills |
| `neutral-white` | `#FFFFFF` | Card surfaces, modal backgrounds |

### Semantic / Accent Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `urgent-red-500` | `#EF4444` | Countdown timer < 30 min, expiry warnings |
| `urgent-red-100` | `#FEE2E2` | Countdown background tint when urgent |
| `amber-500` | `#F59E0B` | Scarcity warning ("Only 1 left!"), moderate urgency |
| `amber-100` | `#FEF3C7` | Scarcity background tint |
| `info-blue-500` | `#3B82F6` | Informational states, "Upcoming" badge |
| `info-blue-100` | `#EFF6FF` | Info background tints |

### Gradient

| Token | Definition | Usage |
|-------|-----------|-------|
| `gradient-brand` | `linear-gradient(135deg, #00A896 0%, #05C46B 100%)` | Splash screens, FAB, hero CTAs |
| `gradient-urgent` | `linear-gradient(135deg, #EF4444 0%, #F59E0B 100%)` | Expiring countdown pill when < 10 min |

---

## 2. Typography

### Typeface

**Primary Font:** [Inter](https://fonts.google.com/specimen/Inter) — available via Google Fonts  
**Fallback stack:** `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

Inter is chosen for its exceptional legibility at small sizes on mobile screens, its extensive weight range, and its clean, modern geometric sans-serif character that supports the brand's "effortless local" feel.

### Type Scale

| Token | Size | Line Height | Weight | Letter Spacing | Usage |
|-------|------|-------------|--------|----------------|-------|
| `text-display` | 32 pt | 40 pt | 700 Bold | −0.5 pt | Onboarding headings, success states |
| `text-h1` | 24 pt | 32 pt | 700 Bold | −0.3 pt | Screen titles, offer discount badge |
| `text-h2` | 20 pt | 28 pt | 600 SemiBold | −0.2 pt | Section headings, business name on detail |
| `text-h3` | 17 pt | 24 pt | 600 SemiBold | 0 pt | Card headings, tab labels |
| `text-body-lg` | 16 pt | 24 pt | 400 Regular | 0 pt | Primary body copy, offer descriptions |
| `text-body` | 14 pt | 22 pt | 400 Regular | 0 pt | Secondary body, metadata |
| `text-body-sm` | 13 pt | 20 pt | 400 Regular | 0.1 pt | Captions, timestamps, micro-labels |
| `text-label` | 12 pt | 16 pt | 500 Medium | 0.3 pt | Tags, chips, badge labels |
| `text-numeric` | 28 pt | 36 pt | 700 Bold | −0.5 pt | Countdown timer numerals (tabular figures) |

**Note for Lovable:** Set `font-feature-settings: "tnum"` on countdown timer elements to ensure monospaced numerals prevent layout jitter as digits change.

---

## 3. Spacing System

LML uses an **8 pt base grid**. All spacing values are multiples of 4 or 8.

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4 pt | Micro gaps — icon-to-label, badge padding |
| `space-2` | 8 pt | Tight component internal padding |
| `space-3` | 12 pt | Standard component internal padding |
| `space-4` | 16 pt | Screen edge margins (horizontal safe area) |
| `space-5` | 20 pt | Section gap between related groups |
| `space-6` | 24 pt | Card internal padding, section headings gap |
| `space-8` | 32 pt | Large section separators |
| `space-10` | 40 pt | Hero sections, splash vertical rhythm |
| `space-12` | 48 pt | Bottom bar height (above safe area inset) |

**Screen edge margin:** 16 pt left and right on all screens.  
**Card corner radius:** 12 pt (standard), 8 pt (small/compact).  
**Section separator:** 1 pt `neutral-300` line or 8 pt `neutral-100` block.

---

## 4. Elevation & Shadows

| Token | Shadow Definition | Usage |
|-------|------------------|-------|
| `shadow-sm` | `0 1px 3px rgba(0,0,0,0.10)` | Input fields, chips |
| `shadow-md` | `0 4px 12px rgba(0,0,0,0.12)` | Cards (OfferCard, VoucherCard) |
| `shadow-lg` | `0 8px 24px rgba(0,0,0,0.16)` | Bottom sheets, modal headers |
| `shadow-fab` | `0 4px 16px rgba(0,168,150,0.40)` | Floating action button (teal-tinted) |

---

## 5. Core Component Styles

### 5.1 Buttons

#### Primary Button
```
Background:     brand-teal-500 (#00A896)
Text:           neutral-white, text-body-lg, weight 600
Height:         52 pt
Corner radius:  12 pt
Padding:        16 pt horizontal
Pressed state:  background → brand-teal-600, scale 0.97
Disabled state: background → neutral-300, text → neutral-500
Shadow:         shadow-md
Full-width:     default on mobile (343 pt on 375 pt screen)
```

#### Primary Button — Gradient Variant (used on Splash and Voucher success)
```
Background:     gradient-brand
All other properties identical to Primary Button
```

#### Secondary Button (Outlined)
```
Background:     transparent
Border:         1.5 pt solid brand-teal-500
Text:           brand-teal-500, text-body-lg, weight 600
Height:         52 pt
Corner radius:  12 pt
Pressed state:  background → brand-teal-100
```

#### Destructive Button
```
Background:     urgent-red-500
Text:           neutral-white, text-body-lg, weight 600
(same geometry as Primary Button)
```

#### Text Link / Tertiary Action
```
Text:           brand-teal-500, text-body, weight 500
No background, no border
Underline: none by default; underline on press
Minimum tap target: 44 × 44 pt
```

---

### 5.2 Discount Badge
```
Background:     brand-teal-500
Text:           neutral-white, text-h3 or text-h1 (size depends on context), weight 700, ALL CAPS
Padding:        6 pt vertical, 12 pt horizontal
Corner radius:  20 pt (pill)
Usage contexts: OfferCard overlay, Offer Detail hero overlay, VoucherCard centred
```

---

### 5.3 Countdown Timer

#### Normal State (> 30 min remaining)
```
Container background:  neutral-100
Border:                1 pt neutral-300
Text:                  text-numeric (28 pt, bold, tabular), neutral-900
Sub-label:             "left" in text-body-sm, neutral-500
Padding:               8 pt vertical, 16 pt horizontal
Corner radius:         8 pt
```

#### Warning State (< 30 min remaining)
```
Container background:  urgent-red-100
Border:                1 pt urgent-red-500
Text colour:           urgent-red-500
(all other properties same as Normal)
```

#### Critical State (< 10 min remaining)
```
Inherits Warning state
+ CSS animation: pulse opacity 1.0 → 0.6 → 1.0, 1 s ease-in-out, infinite
+ Optional: subtle scale 1.0 → 1.02 → 1.0 in sync
```

---

### 5.4 Category Chip

#### Unselected
```
Background:     neutral-100
Border:         1 pt neutral-300
Text:           neutral-700, text-label, weight 500
Icon:           16 × 16 pt, neutral-500, leading the label
Padding:        8 pt vertical, 12 pt horizontal
Corner radius:  20 pt (pill)
Height:         34 pt
```

#### Selected
```
Background:     brand-teal-100
Border:         1.5 pt brand-teal-500
Text:           brand-teal-600, text-label, weight 600
Icon:           brand-teal-500
```

---

### 5.5 Offer Card (ConsumerOfferCard)

```
Width:          343 pt (full screen width minus 2× space-4 margin)
Total height:   ~180 pt
Corner radius:  12 pt
Shadow:         shadow-md
Background:     neutral-white

Hero image:
  Height:       120 pt
  Width:        full card width
  Border-radius: 12 pt top-left, 12 pt top-right, 0 bottom
  Object-fit:   cover

Discount badge overlay:
  Position:     absolute bottom-left of image, 8 pt inset
  Component:    Discount Badge (see 5.2)

Bottom section (60 pt):
  Padding:      8 pt vertical, 12 pt horizontal
  Layout:       two-column flex — left content, right countdown
  Left:
    Business name:    text-h3, neutral-900, single line
    Distance chip:    text-label, neutral-500, "· 0.3 mi" prefix separator
    Category tag:     text-label chip, grey
  Right:
    Countdown component (compact variant, 80 pt wide)

Scarcity label (shown conditionally):
  Positioned at top-right of image
  Background: amber-500, text neutral-white, text-label
  Padding: 4 pt 8 pt, corner-radius 4 pt
```

---

### 5.6 Voucher Card

```
Width:          343 pt
Corner radius:  16 pt
Background:     neutral-white
Shadow:         shadow-lg
Border:         1.5 pt dashed neutral-300

Header row:
  Left:         LML logo mark (24 pt height)
  Right:        Business name, text-body, neutral-700

Discount badge (centred):
  Size:         text-display (32 pt), gradient-brand background pill
  Margin:       24 pt top/bottom

Offer description:
  text-body-lg, neutral-900, centred, max 2 lines

QR code:
  Size:         160 × 160 pt
  Background:   neutral-white, 8 pt padding surrounding QR module
  Margin:       24 pt top/bottom

Numeric code:
  text-h3, neutral-900, centred, letter-spacing 0.15 em
  Example: "LML-8472-X"

Expiry label:
  text-body-sm, neutral-500, centred
  "Valid until 3:30 PM today"

Dashed separator line (cosmetic):
  1 pt dashed neutral-300, full width, with scissor icon centred
```

---

### 5.7 Input Fields

```
Height:         52 pt
Background:     neutral-white
Border:         1.5 pt solid neutral-300
Border-radius:  10 pt
Padding:        0 16 pt horizontal
Font:           text-body-lg, neutral-900
Placeholder:    text-body-lg, neutral-500

Focus state:
  Border:       1.5 pt solid brand-teal-500
  Shadow:       0 0 0 3pt brand-teal-100

Error state:
  Border:       1.5 pt solid urgent-red-500
  Error message: text-body-sm, urgent-red-500, 4 pt below field

Label (above field):
  text-label, neutral-700, weight 500
  8 pt below label to field

Helper / char counter (below field):
  text-body-sm, neutral-500
  Char counter right-aligned
```

---

### 5.8 Toggle / Switch

```
Track (off):    neutral-300, 51 × 31 pt, border-radius 16 pt
Track (on):     brand-teal-500
Thumb:          neutral-white, 27 × 27 pt circle, shadow-sm
Transition:     200 ms ease-in-out
```

---

### 5.9 Tab Bar (Bottom Navigation)

```
Height:         49 pt (+ safe area inset below)
Background:     neutral-white
Border-top:     1 pt neutral-300
Shadow:         0 -2px 8px rgba(0,0,0,0.06)

Tab item:
  Icon:         24 × 24 pt
  Label:        text-label (12 pt), weight 500
  Gap:          4 pt icon to label
  Active:       icon + label → brand-teal-500
  Inactive:     icon + label → neutral-500
  Tap target:   full tab column
```

---

### 5.10 FAB (Floating Action Button) — Retailer App

```
Size:           56 × 56 pt circle
Background:     gradient-brand (brand-teal-500 → brand-green-500, 135°)
Icon:           "+" symbol, 28 pt, neutral-white
Shadow:         shadow-fab
Position:       fixed bottom-right, 20 pt from right edge, 20 pt above tab bar
Pressed state:  scale 0.93, 150 ms spring
```

---

### 5.11 Bottom Sheet

```
Background:     neutral-white
Border-radius:  16 pt top-left, 16 pt top-right, 0 bottom
Handle:         40 × 4 pt pill, neutral-300, centred, 12 pt from top
Shadow:         shadow-lg (upward)
Backdrop:       rgba(0,0,0,0.40) scrim behind sheet
Swipe-down:     dismiss gesture threshold 40% of sheet height
```

---

### 5.12 Progress / Step Indicator

```
Used in:        Onboarding flows (both apps)
Style:          4 or 3 horizontal pill segments
Active segment: brand-teal-500, height 4 pt, border-radius 2 pt
Inactive:       neutral-300, height 4 pt
Gap:            8 pt between segments
Total width:    fills screen width minus 32 pt (2 × space-4 margin)
Transition:     width expands with 300 ms ease animation
```

---

## 6. Logo Mark

**Concept:** Stopwatch body fused with a location pin drop shape.
- The pin's body doubles as the stopwatch dial
- A single tick hand inside points at approximately the 11 o'clock position (suggesting "almost time")
- Clean, mono-line construction suitable for small sizes

**Usage sizes:**
- App icon: 1024 × 1024 pt (full colour on neutral-white)
- In-app header: 32 × 32 pt
- Voucher card: 24 pt height (preserve aspect ratio)
- Splash screen: 120 × 120 pt

**Colour variants:**
- Primary: `brand-teal-500` on white
- Reversed: `neutral-white` on `brand-teal-500` or gradient background
- Monochrome: `neutral-900` on light backgrounds (print / greyscale contexts)

**Clear space:** Minimum 1× the logo height on all sides. Never place logo on patterned or photo backgrounds without a solid container.

---

## 7. Iconography

**Icon library:** [Lucide](https://lucide.dev/) (MIT licence, consistent stroke style)  
**Stroke weight:** 1.75 pt at 24 pt render size  
**Colour:** Inherits from context (active: `brand-teal-500`, inactive: `neutral-500`, on-dark: `neutral-white`)

**Key icon mappings:**

| Element | Lucide Icon Name |
|---------|-----------------|
| Dashboard tab | `layout-dashboard` |
| Post Offer tab | `plus-circle` |
| My Offers tab | `tag` |
| Analytics tab | `bar-chart-2` |
| Profile tab | `store` |
| Discover tab | `home` |
| Map tab | `map-pin` |
| My Vouchers tab | `ticket` |
| Notifications tab | `bell` |
| Account tab | `user` |
| Claim / Voucher | `qr-code` |
| Countdown | `timer` |
| Distance | `navigation` |
| Category: Barber | `scissors` |
| Category: Salon | `sparkles` |
| Category: Gym | `dumbbell` |
| Category: Restaurant | `utensils` |
| Category: Retail | `shopping-bag` |
| Share | `share-2` |
| Settings | `settings` |
| Camera / photo | `camera` |
| Edit | `pencil` |
| Delete / remove | `trash-2` |
| Success / redeemed | `circle-check` |
| Expired | `circle-x` |

---

## 8. Motion & Animation

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Screen transitions | Slide in from right | 280 ms | `ease-in-out` |
| Modal / bottom sheet appear | Slide up from bottom | 320 ms | `cubic-bezier(0.16, 1, 0.3, 1)` (spring) |
| Modal dismiss | Slide down | 240 ms | `ease-in` |
| Button press | Scale 0.97 | 120 ms | `ease-out` |
| Offer card appear (feed load) | Fade + translate Y 12 pt up | 200 ms | `ease-out`, staggered 40 ms per card |
| Success confetti (claim) | Burst from centre, gravity fall | 1 500 ms | Custom particle physics |
| Countdown tick | Digit flip (y-axis rotate 90°) | 180 ms | `ease-in-out` |
| Urgent pulse | Opacity 1.0 → 0.6 → 1.0 | 1 000 ms | `ease-in-out`, `infinite` |
| FAB entry | Scale 0 → 1.05 → 1.0 | 300 ms | Spring |
| Toggle switch | Thumb slide + track colour | 200 ms | `ease-in-out` |

---

## 9. Responsive Behaviour

All layouts are designed for a **375 pt base width** (iPhone SE / standard). Adaptive adjustments:

| Breakpoint | Width | Adjustment |
|-----------|-------|-----------|
| Small | < 375 pt | Font scale −1 pt on display/h1; card image height −10 pt |
| Standard | 375–430 pt | No adjustment — base design |
| Large | > 430 pt (Pro Max) | Horizontal padding increases to 24 pt; cards stretch to fill |

**Safe areas:** All sticky headers, bottom bars, and FABs must respect iOS safe area insets (`env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`) and Android gesture navigation bars.

---

## 10. Accessibility

- **Colour contrast:** All text on teal backgrounds must meet WCAG AA (4.5:1 for body text, 3:1 for large text). `neutral-white` on `brand-teal-500` achieves ~3.8:1 — use `brand-teal-600` for text-on-teal if needed.
- **Minimum tap target:** 44 × 44 pt for all interactive elements (per Apple HIG and Material guidelines).
- **Dynamic Type:** Font sizes should scale with OS accessibility font size settings. Use relative units (sp on Android, `UIFont.preferredFont` on iOS).
- **Labels:** All icons without visible text labels must have accessibility labels / content descriptions.
- **Countdowns:** Provide `aria-live="polite"` region updates for screen reader users (announce every 5 minutes, not every second).
- **Reduced Motion:** Respect `prefers-reduced-motion`. Disable particle animations and pulse animations; replace with static success state and solid colour urgency indicator.

---

## 11. Dark Mode

Dark mode is a **V2 feature**. MVP ships light mode only.

Design token seeds for future dark mode (do not implement in MVP):

| Light Token | Dark Equivalent |
|------------|----------------|
| `neutral-white` | `#1C1C1E` |
| `neutral-100` | `#2C2C2E` |
| `neutral-900` | `#F2F2F7` |
| `brand-teal-500` | `#00C4B0` (brightness +15%) |

---

## 12. Lovable / Stitch Export Notes

When importing this design system into Lovable or Stitch:

1. **Create a Colour Styles library** with all tokens in §1. Name tokens exactly as listed (`brand-teal-500`, `neutral-900`, etc.) for component binding.
2. **Create Text Styles** for each entry in §2 Type Scale. Set Inter as the project font; Lovable's Google Fonts integration supports this natively.
3. **Define Spacing Variables** as a set (space-1 through space-12) and apply them consistently — do not use hardcoded pixel values in component definitions.
4. **Build components as Lovable Components** in this order (dependency order):
   - CategoryChip, DiscountBadge, CountdownTimer
   - OfferCard, VoucherCard
   - PrimaryButton, SecondaryButton, InputField
   - BottomSheet, TabBar, FAB
   - Full screens (compose from above components)
5. **Use auto-layout / flex** throughout — no fixed-position inner elements except the FAB and badge overlays on cards.
6. **Prototype links:** Connect Post Offer (R-Post-1 → R-Post-2 → R-Post-3 → R-Dashboard) and Claim Flow (C-Offer-Detail → C-Claim-1 → C-Claim-2) as interactive prototype paths for stakeholder demos.
