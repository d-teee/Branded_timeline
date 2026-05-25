# Last Minute Local (LML) — Product Specification

**Version:** 1.0  
**Date:** 2026-05-25  
**Status:** Draft — for developer briefing (Lovable)

---

## 1. Overview

Last Minute Local (LML) is a two-sided mobile marketplace connecting independent high street businesses with nearby consumers through real-time, time-limited discount offers. The core value exchange: businesses recover revenue from unfilled appointment slots and excess inventory; consumers get hyper-local, time-sensitive deals.

**Primary analogy:** Too Good To Go, applied to local service businesses and independent retailers.

**Target business categories:** Barbers, hair salons, beauty salons / beauticians, gyms / fitness studios, restaurants / cafés, independent retailers.

**Platform:** iOS and Android (parity requirement). Mobile-first throughout.

---

## 2. Navigation Structure

### 2.1 Retailer App — Tab Bar Navigation

```
[ Dashboard ] [ Post Offer ] [ My Offers ] [ Analytics ] [ Profile ]
```

| Tab | Icon | Description |
|-----|------|-------------|
| Dashboard | grid | Today's snapshot — active offers, claims, quick stats |
| Post Offer | plus-circle | Primary action — create a new offer |
| My Offers | tag | All live, scheduled, and past offers |
| Analytics | bar-chart | Views, claims, redemption rates |
| Profile | store | Business settings, account, integrations |

### 2.2 Consumer App — Tab Bar Navigation

```
[ Discover ] [ Map ] [ My Vouchers ] [ Notifications ] [ Account ]
```

| Tab | Icon | Description |
|-----|------|-------------|
| Discover | home | Feed of nearby live offers, sortable and filterable |
| Map | map-pin | Map view of nearby active offers |
| My Vouchers | ticket | Active and redeemed vouchers |
| Notifications | bell | Notification history and preference settings |
| Account | user | Profile, location, category preferences |

---

## 3. Retailer App — Screen-by-Screen Specification

### 3.1 Onboarding Flow

#### Screen R-OB-1: Welcome / Splash
- **Content:** LML logo (stopwatch-within-a-location-pin), tagline "Fill every slot. Earn every minute.", two CTAs.
- **Components:**
  - Full-bleed teal gradient background
  - Logo mark centred, 120 × 120 pt
  - Tagline in H2 weight below logo
  - Primary button: "List My Business" → R-OB-2
  - Secondary text link: "I already have an account → Sign In" → R-OB-Auth
- **Interactions:** Both buttons navigate forward; no back action.

#### Screen R-OB-2: Business Details
- **Content:** Step 1 of 4 — core business identity fields.
- **Components:**
  - Progress indicator: 4-step pill bar, step 1 active
  - Text input: Business name (required, max 60 chars)
  - Dropdown / segmented selector: Category (Barber | Hair Salon | Beauty | Gym | Restaurant | Retailer | Other)
  - Text input: Address line 1 (required)
  - Text input: Address line 2 (optional)
  - Text input: City (required)
  - Text input: Postcode (required, validated format)
  - Auto-complete powered by mapping API (Google Places or Mapbox)
  - Primary button: "Continue" → R-OB-3 (disabled until required fields complete)
- **Interactions:** Address field triggers Places autocomplete on focus. Selecting a suggestion populates all address sub-fields.

#### Screen R-OB-3: Profile Photo
- **Content:** Step 2 of 4 — business photo upload.
- **Components:**
  - Progress indicator, step 2 active
  - Large dashed upload zone (280 × 200 pt), tap to open camera / photo library
  - Preview thumbnail once image selected, with "Remove" and "Change" micro-actions
  - Caption text: "Add a photo that represents your business — your shopfront, logo, or team"
  - Secondary link: "Skip for now" → R-OB-4
  - Primary button: "Continue" → R-OB-4
- **Interactions:** Native image picker; crop to 4:3. Image compressed client-side to max 2 MB before upload.

#### Screen R-OB-4: Account Setup
- **Content:** Step 3 of 4 — email and password.
- **Components:**
  - Progress indicator, step 3 active
  - Text input: Contact name (required)
  - Text input: Email address (required, validated)
  - Text input: Password (required, min 8 chars, show/hide toggle)
  - Text input: Confirm password
  - Checkbox: Agree to Terms & Privacy Policy (link opens in-app browser sheet)
  - Primary button: "Continue" → R-OB-5
- **Interactions:** Real-time password strength indicator beneath password field.

#### Screen R-OB-5: Notifications Permission
- **Content:** Step 4 of 4 — push notification opt-in.
- **Components:**
  - Progress indicator, step 4 active
  - Illustration of phone with notification card (on-brand teal tones)
  - Heading: "Never miss a claim"
  - Body: "We'll alert you instantly when a consumer claims one of your offers."
  - Primary button: "Enable Notifications" → triggers OS permission dialog → R-Dashboard
  - Secondary text link: "Not now" → R-Dashboard
- **Interactions:** On OS dialog response (allow or deny), record preference; surface settings reminder banner on Dashboard if denied.

#### Screen R-OB-Auth: Sign In
- **Components:** Email field, password field, "Forgot password" link, "Sign In" primary button, divider, "Create account" link.

---

### 3.2 Dashboard (R-Dashboard)

- **Content:** Today's performance at a glance.
- **Components:**
  - Header: Business name + profile photo thumbnail (right-aligns to Profile tab)
  - Date chip: "Today — Monday 25 May"
  - Summary cards (horizontal scroll row, 3 visible):
    - Active Offers (count, teal background)
    - Claims Today (count, green background)
    - Slots Filled % (percentage, amber background)
  - Section: "Active Offers" — vertical list of OfferCard components (see §3.3 My Offers for card anatomy); empty state if none ("Post your first offer — tap +")
  - Section: "Recent Claims" — last 5 claim events, each showing consumer initials avatar, offer name, time claimed, status badge (Pending Redemption / Redeemed)
  - FAB (floating action button): large teal "+" in bottom-right corner, navigates to Post Offer flow
- **Interactions:**
  - Tapping an OfferCard → Offer Detail (R-Offer-Detail)
  - Tapping a Claim row → Claim Detail sheet (R-Claim-Detail)
  - Tapping FAB → R-Post-1
  - Pull-to-refresh updates all data

---

### 3.3 Post Offer Flow

#### Screen R-Post-1: Offer Photo & Description
- **Content:** Step 1 of 3 in a bottom-sheet modal stack (full-screen sheets, swipe-down to dismiss).
- **Components:**
  - Sheet handle + title "New Offer" + step dots (3 dots, first active)
  - Photo upload zone (16:9 ratio, 343 pt wide): tap to select from camera or library; preview once selected
  - Multi-line text input: "Describe the offer" (required, max 120 chars), char counter bottom-right
  - Character counter badge
  - Primary button: "Next" → R-Post-2
- **Interactions:** Photo is required; "Next" disabled until both photo and description provided.

#### Screen R-Post-2: Offer Terms
- **Content:** Step 2 of 3 — pricing, timing, and capacity.
- **Components:**
  - Step dots, second active
  - Segmented control: Category tag (pre-filled from business category, editable — Haircut | Colour | Treatment | Class | Meal | Retail | Other)
  - Discount stepper or segmented control: 10% | 20% | 30% | 40% | 50%+ (tapping 50%+ reveals free-entry % input, integer, 1–99)
  - Time picker: "Offer expires at" — wheel picker showing times in 15-min increments, defaulting to +2 hours from now; minimum = now + 30 min; maximum = end of today (23:59)
  - Stepper: "Maximum claims" (1–50, default 5); label reads "Limit to [N] claims"
  - Optional toggle: "Repeat this offer" → if toggled, shows day-of-week multi-select (V2 feature, shown greyed with "Coming soon" badge in MVP)
  - Primary button: "Next" → R-Post-3
- **Interactions:** Discount segments highlighted in teal on selection. Time picker scrolls native-style.

#### Screen R-Post-3: Preview & Publish
- **Content:** Step 3 of 3 — full offer preview as a consumer would see it, plus publish action.
- **Components:**
  - Step dots, third active
  - Offer preview card (full-width, styled as ConsumerOfferCard — see §4 Consumer App)
  - Checklist summary: Photo ✓, Description ✓, Discount ✓, Expiry ✓, Max claims ✓
  - Toggle: "Make live immediately" (default ON) vs "Save as draft"
  - Primary button: "Go Live" (teal, large) — one tap publishes offer → success animation → R-Dashboard
  - Secondary button: "Edit" → back to R-Post-1
- **Interactions:**
  - "Go Live" triggers haptic feedback + animated checkmark ("Your offer is live!") overlay for 1.5 s before auto-dismiss
  - If "Save as draft" selected, button label changes to "Save Draft"; navigates to My Offers

---

### 3.4 My Offers (R-Offers)

- **Content:** All offers grouped by status.
- **Components:**
  - Segmented control at top: Live | Upcoming | Drafts | Past
  - List of OfferCards per selected segment
  - OfferCard anatomy:
    - Offer photo thumbnail (60 × 60 pt, rounded 8 pt)
    - Offer description (truncated to 2 lines)
    - Discount badge (e.g. "30% OFF") — teal pill
    - Category tag — grey pill
    - Expiry countdown chip (e.g. "Expires in 1h 22m") — red when < 30 min
    - Claims progress bar: "3 / 5 claimed"
    - Context menu (three-dot icon): Edit | Pause | Duplicate | Delete
  - Empty state per segment: contextual illustration + prompt copy
- **Interactions:**
  - Tap card → R-Offer-Detail
  - Context menu "Pause" toggles offer visibility without deleting
  - Context menu "Duplicate" pre-fills Post Offer flow with same values
  - Swipe-left on card reveals Delete action (destructive, requires confirmation alert)

#### Screen R-Offer-Detail
- **Components:**
  - Full-width offer photo
  - Offer details: description, discount, expiry, category, max claims
  - Claims list: each claim shows consumer initials + masked email, claim time, redemption status
  - "Mark Redeemed" button per claim (for manual redemption flow — see §5 Claims/Redemption)
  - Edit button (navigates back to Post Offer flow pre-filled)
  - "End Offer Early" button (destructive action; confirmation required)

#### Screen R-Claim-Detail (bottom sheet)
- **Components:**
  - Consumer initials avatar (large)
  - Claim timestamp
  - Offer summary (photo thumbnail + description)
  - QR code of the voucher (for retailer to scan or visually verify)
  - "Mark as Redeemed" primary button
  - Status badge: Pending | Redeemed | Expired

---

### 3.5 Analytics (R-Analytics)

- **Content:** Performance data for the business's offer history.
- **Components:**
  - Date range selector: Today | This Week | This Month | Custom
  - Summary stat cards (2-column grid):
    - Total Offers Posted
    - Total Views
    - Total Claims
    - Average Redemption Rate (%)
    - Revenue Recovered (estimated — claims × avg discount value, displayed as "~£X saved for customers")
    - Best Performing Category
  - Line chart: Offers Posted vs Claims over selected period (simple, teal line)
  - Ranked table: Top 5 offers by claim count (photo thumbnail, description, claims, redemption rate)
- **Interactions:**
  - Tapping a row in the ranked table → R-Offer-Detail for that offer
  - Date range "Custom" → date range picker sheet

---

### 3.6 Profile / Settings (R-Profile)

- **Content:** Business account management.
- **Components:**
  - Business photo (editable, tap to change) + business name
  - Section: Business Details — name, category, address (each row tappable to edit inline)
  - Section: Notifications — toggle per event type:
    - New claim on an offer
    - Offer about to expire (30-min warning)
    - Daily performance summary
  - Section: Integrations — connection cards:
    - Fresha (Connect / Connected badge)
    - Booksy (Connect / Connected badge)
    - Square (Connect / Connected badge)
    - Google Calendar (Connect / Connected badge)
  - Section: Account — Change email, Change password, Subscription plan (MVP: free; V2 paid tiers shown greyed)
  - Danger zone: Delete account
  - Sign Out button

---

## 4. Consumer App — Screen-by-Screen Specification

### 4.1 Onboarding Flow

#### Screen C-OB-1: Welcome / Splash
- **Content:** LML logo, tagline "Local deals. Right now. Near you.", two CTAs.
- **Components:**
  - Same brand treatment as Retailer splash but consumer-oriented copy
  - Primary button: "Get Started" → C-OB-2
  - Secondary link: "I have an account → Sign In" → C-OB-Auth

#### Screen C-OB-2: Account Creation
- **Components:**
  - Progress indicator: 3-step pill bar, step 1 active
  - Text input: First name (required)
  - Text input: Email address (required, validated)
  - Text input: Password (required, 8+ chars, show/hide toggle)
  - Legal checkbox: Terms & Privacy
  - Social sign-in options: "Continue with Apple" | "Continue with Google" (both available as alternative to form)
  - Primary button: "Continue" → C-OB-3

#### Screen C-OB-3: Location Permission
- **Content:** Step 2 of 3 — location access for hyperlocal offers.
- **Components:**
  - Map illustration showing location pin with offer cards radiating outward
  - Heading: "Find deals near you"
  - Body: "LML needs your location to show offers within walking distance. We only use your location while the app is open."
  - Primary button: "Allow Location" → triggers OS location dialog → C-OB-4
  - Secondary link: "Enter postcode instead" → shows postcode text input inline (fallback for denied location)

#### Screen C-OB-4: Category Preferences
- **Content:** Step 3 of 3 — personalise the feed.
- **Components:**
  - Grid of category chips (2 columns, icon + label each):
    - Barber | Hair Salon | Beauty | Gym | Restaurant | Retail
  - Each chip is selectable/deselectable (teal fill = selected)
  - Subtext: "We'll prioritise these in your feed and send alerts only for categories you choose."
  - Primary button: "Let's Go" → C-Home (minimum 0 required, but "Select at least one" nudge if none)
  - Text link: "Skip — show me everything"

#### Screen C-OB-Auth: Sign In
- **Components:** Email, password, "Forgot password", "Sign In" button, social sign-in, "Create account" link.

---

### 4.2 Discover / Home Feed (C-Home)

- **Content:** Live, nearby offers sorted by relevance (distance + time remaining).
- **Components:**
  - Fixed header:
    - Location chip (tap to change radius): "Within 0.5 mi" — bottom sheet with radius slider (0.5 / 1 / 2 / 5 miles)
    - "LML" wordmark centred
    - Notification bell icon (right)
  - Filter bar (horizontal scroll, below header, sticky):
    - Chip: "All" (default selected)
    - Category chips: Barber, Salon, Beauty, Gym, Restaurant, Retail
    - Chip: "Ending Soon" (sorts by soonest expiry first)
  - Feed list: vertical scroll of ConsumerOfferCard components
  - ConsumerOfferCard anatomy (full-width card, 343 × 180 pt):
    - Hero image (full-width, 343 × 120 pt, rounded top-corners)
    - Bottom section (white, 60 pt):
      - Left: Discount badge ("40% OFF" — teal pill), Business name, Distance chip ("0.3 mi")
      - Right: Countdown timer ("1h 22m left" → red when < 30 min; "12m left" pulses)
      - Category tag (grey pill)
      - Scarcity label if < 20% capacity remaining: "Only 1 left!" (amber)
  - Pull-to-refresh: updates feed with new offers
  - Empty state: "No deals near you right now — check back soon!" + illustration
- **Interactions:**
  - Tap any card → C-Offer-Detail
  - Tap filter chip → feed re-filters in place (no full reload)
  - Expired offers silently drop from the feed; if visible card expires during session, it fades out with "Offer ended" overlay

---

### 4.3 Map View (C-Map)

- **Content:** Spatial view of active nearby offers.
- **Components:**
  - Full-screen map (MapBox or Google Maps SDK)
  - User location dot (teal)
  - Offer pins: custom stopwatch-location-pin icon, teal; clusters when zoomed out
  - Cluster badges show count
  - Bottom sheet (collapsed by default, shows top 10% of screen): offer cards for visible map region, horizontally scrollable
  - Expanded bottom sheet (drag up): full list of offers in current map view
  - Filter bar (identical to C-Home) overlaid at top of map
- **Interactions:**
  - Tap a pin → pin expands to show discount badge + business name callout; tapping callout → C-Offer-Detail
  - Dragging map re-queries offers for new viewport ("Search this area" button appears)
  - Tapping a card in bottom sheet pan-and-zooms map to that pin

---

### 4.4 Offer Detail (C-Offer-Detail)

- **Content:** Full information on a single offer, with claim action.
- **Components:**
  - Navigation: back arrow (top left), share icon (top right — shares deep link)
  - Hero image (full-width, 220 pt height)
  - Discount badge overlay on image (bottom-left, large pill: "30% OFF")
  - Section: Offer details
    - Business name (H1)
    - Category tag chip
    - Offer description (full, untruncated)
    - Expiry countdown (large format: "Expires in 1h 22m" — red < 30 min, pulses < 10 min)
    - Scarcity row: "4 of 5 claims remaining" — progress bar
  - Section: About the business
    - Business photo (40 × 40 pt circle) + name + category
    - Address text
    - Map thumbnail (static map, 343 × 120 pt) — tappable → opens native maps app for directions
    - Distance chip
  - Sticky bottom bar:
    - "Claim This Offer" button (primary, full-width teal) — active while claims remain and offer not expired
    - If already claimed: "You've claimed this offer" (disabled, shows "View Voucher" link)
    - If sold out: "All claims taken" (disabled, grey)
    - If expired: "Offer has ended" (disabled, grey)
- **Interactions:**
  - "Claim This Offer" → C-Claim-Flow
  - Share icon → native share sheet with deep link to offer detail
  - Map thumbnail → opens Apple Maps / Google Maps with business address

---

### 4.5 Claim Flow (C-Claim-Flow)

#### Screen C-Claim-1: Confirm Claim
- **Content:** One-tap confirmation before committing the claim.
- **Presentation:** Full-screen modal (not a tab nav screen).
- **Components:**
  - Header: "Confirm your claim"
  - Offer summary (photo thumbnail + name + discount)
  - Body text: "Claiming reserves one slot for you. Show your voucher to the business to redeem."
  - Expiry reminder: "Offer expires at 3:30 PM — use it before then."
  - Primary button: "Confirm Claim" → POST claim to API → C-Claim-2
  - Secondary text link: "Cancel"
- **Interactions:** Single tap on Confirm; no double-confirm required.

#### Screen C-Claim-2: Voucher Delivered
- **Content:** Success state — the consumer's voucher.
- **Components:**
  - Success animation (checkmark bursting to confetti, 1.5 s, teal palette)
  - Heading: "You're in!"
  - Voucher card (white card with subtle shadow, 343 pt wide):
    - LML logo top-left, business name top-right
    - Discount badge (large, centred)
    - Offer description
    - QR code (centred, 160 × 160 pt) — encodes voucher UUID
    - Numeric code below QR (e.g. "LML-8472-X") for manual entry fallback
    - "Valid until [time today]" expiry label
    - Dashed border with scissor icon (cosmetic)
  - "Save to Wallet" button (Apple Wallet / Google Wallet — V2)
  - "View in My Vouchers" text link
  - Primary button: "Done" — dismisses modal, returns to feed
- **Interactions:** Voucher is immediately queryable. QR code can be scanned by retailer app or a standard QR scanner.

---

### 4.6 My Vouchers (C-Vouchers)

- **Content:** All claims made by this consumer.
- **Components:**
  - Segmented control: Active | Redeemed | Expired
  - List of VoucherCards:
    - Active: full colour, shows countdown to offer expiry + "Show Voucher" action (taps open full-screen QR view)
    - Redeemed: greyscale, "Redeemed" badge, redemption timestamp
    - Expired: greyscale, "Expired" badge
  - Empty state per segment: contextual illustration + copy
- **Interactions:**
  - Tap Active VoucherCard → full-screen QR view (high-brightness auto-boost for scanning)
  - QR full-screen view: business name, discount, QR (large), numeric code, expiry countdown

---

### 4.7 Notifications (C-Notifications)

- **Content:** Notification history and alert preferences.
- **Components:**
  - Tab sub-header: "Alerts" | "Settings" (segmented)
  - Alerts tab: chronological list of past notifications
    - Each row: category icon, title, body preview, relative timestamp, unread indicator
    - Tap row → C-Offer-Detail for the referenced offer (if still active) or expired offer summary
  - Settings tab:
    - Section heading: "Alert me to deals in..."
    - Toggle rows per category (Barber, Hair, Beauty, Gym, Restaurant, Retail) — teal toggle
    - Section: Radius — slider (0.5 / 1 / 2 / 5 mi), updates push notification filter
    - Section: Quiet Hours — time range picker (e.g. 10 PM – 7 AM)
    - Master toggle: "All notifications" — off disables everything
- **Interactions:** Toggling a category immediately updates notification subscription server-side.

---

### 4.8 Account (C-Account)

- **Content:** Consumer profile and settings.
- **Components:**
  - Avatar (initials-generated circle, editable via profile photo upload)
  - Name + email
  - Section: Preferences — location radius, category preferences (links back to C-OB-4 re-runnable flow)
  - Section: Account — Change email, Change password, Delete account
  - Sign Out

---

## 5. Data Model

### 5.1 Users

```
users
  id                UUID PK
  role              ENUM('retailer', 'consumer')
  email             VARCHAR(255) UNIQUE NOT NULL
  password_hash     VARCHAR NOT NULL
  first_name        VARCHAR(100)
  last_name         VARCHAR(100)
  avatar_url        VARCHAR(500)
  push_token        VARCHAR(500)           -- FCM / APNs token
  notification_prefs JSONB                 -- { categories: [], radius_miles: 1, quiet_start: "22:00", quiet_end: "07:00" }
  created_at        TIMESTAMP
  updated_at        TIMESTAMP
```

### 5.2 Businesses

```
businesses
  id                UUID PK
  owner_id          UUID FK → users.id
  name              VARCHAR(100) NOT NULL
  category_id       UUID FK → categories.id
  address_line1     VARCHAR(200)
  address_line2     VARCHAR(200)
  city              VARCHAR(100)
  postcode          VARCHAR(20)
  latitude          DECIMAL(9,6)
  longitude         DECIMAL(9,6)
  profile_photo_url VARCHAR(500)
  integrations      JSONB                 -- { fresha: { connected: bool, token: str }, booksy: {...}, square: {...} }
  created_at        TIMESTAMP
  updated_at        TIMESTAMP
```

### 5.3 Categories

```
categories
  id                UUID PK
  slug              VARCHAR(50) UNIQUE    -- 'barber', 'hair_salon', 'beauty', 'gym', 'restaurant', 'retail'
  label             VARCHAR(100)          -- 'Barber', 'Hair Salon', etc.
  icon_name         VARCHAR(50)           -- maps to icon library key
  sort_order        INTEGER
```

### 5.4 Offers

```
offers
  id                UUID PK
  business_id       UUID FK → businesses.id
  category_id       UUID FK → categories.id
  photo_url         VARCHAR(500) NOT NULL
  description       VARCHAR(120) NOT NULL
  discount_pct      INTEGER NOT NULL      -- 1–99
  original_price    DECIMAL(8,2)          -- optional, for display only
  expires_at        TIMESTAMP NOT NULL
  max_claims        INTEGER NOT NULL DEFAULT 5
  claims_count      INTEGER NOT NULL DEFAULT 0
  status            ENUM('draft', 'live', 'paused', 'ended', 'expired')
  latitude          DECIMAL(9,6)          -- denormalised from business for geo queries
  longitude         DECIMAL(9,6)
  view_count        INTEGER DEFAULT 0
  created_at        TIMESTAMP
  updated_at        TIMESTAMP

  -- Index: (status, expires_at, latitude, longitude) for geo + time queries
```

### 5.5 Claims / Vouchers

```
claims
  id                UUID PK
  offer_id          UUID FK → offers.id
  consumer_id       UUID FK → users.id
  voucher_code      VARCHAR(20) UNIQUE NOT NULL   -- e.g. LML-8472-X
  qr_payload        VARCHAR(500)                  -- UUID encoded for QR, resolves to this claim
  status            ENUM('active', 'redeemed', 'expired', 'cancelled')
  claimed_at        TIMESTAMP
  redeemed_at       TIMESTAMP
  redeemed_by       UUID FK → users.id            -- retailer user who marked redeemed
  expires_at        TIMESTAMP                     -- matches offer.expires_at
```

### 5.6 Notifications (log)

```
notifications
  id                UUID PK
  recipient_id      UUID FK → users.id
  type              ENUM('new_offer_nearby', 'offer_expiring', 'claim_received', 'daily_summary', 'offer_ended')
  title             VARCHAR(200)
  body              TEXT
  deep_link         VARCHAR(500)          -- in-app route e.g. /offers/:id
  offer_id          UUID FK → offers.id NULLABLE
  claim_id          UUID FK → claims.id NULLABLE
  sent_at           TIMESTAMP
  read_at           TIMESTAMP NULLABLE
```

### 5.7 Analytics Events (for V2 aggregation)

```
offer_events
  id                UUID PK
  offer_id          UUID FK → offers.id
  event_type        ENUM('view', 'detail_view', 'claim', 'share')
  consumer_id       UUID FK → users.id NULLABLE
  occurred_at       TIMESTAMP
```

---

## 6. Third-Party Integrations

### 6.1 Mapping
- **Mapbox** (recommended) or Google Maps Platform
  - Consumer Map view: Mapbox GL JS / Maps SDK for iOS & Android
  - Retailer address autocomplete: Mapbox Search API or Google Places API
  - Static map thumbnail on Offer Detail: Mapbox Static Images API
  - Geofencing / proximity query: PostGIS extension on PostgreSQL (server-side radius queries using `ST_DWithin`)

### 6.2 Push Notifications
- **Firebase Cloud Messaging (FCM)** for cross-platform (iOS via APNs bridge, Android direct)
- Trigger events requiring push:
  - New offer posted within consumer's radius + matching category preference
  - Offer expiring in 30 minutes (to consumers who have an active claim)
  - New claim received (to retailer)
  - Daily summary digest (to retailer, configurable time)
- Server-side fan-out: background worker queries consumers by location + category preference and dispatches push via FCM

### 6.3 Calendar / Booking Integrations
- **Fresha API:** OAuth 2.0 connection; pull available appointment slots to surface suggested offer times; optionally block calendar when offer slot is filled
- **Booksy API:** Same pattern as Fresha; retailer connects in Profile settings
- **Square Appointments API:** OAuth 2.0; pull open slots; write a booking note when offer is redeemed
- **Google Calendar API:** OAuth 2.0; retailer can sync offer windows to their personal Google Calendar
- MVP: integrations are shown as connection points in Profile but are gated behind a "Coming Soon" state; full implementation in V2

### 6.4 Payments
- **MVP:** No in-app payment processing. Vouchers are free to claim; payment occurs at point of service in-person.
- **V2 — Stripe Connect:**
  - Pre-payment option: consumer pays a nominal deposit at claim time (reduces no-shows)
  - Retailer onboarding via Stripe Connect Express (handles KYC)
  - Platform fee (e.g. 5–10% of transaction) taken at redemption
  - Stripe Issuing or Stripe Payment Links as voucher delivery mechanism

### 6.5 AI Dynamic Pricing (Hook for V2)
- **OpenAI API / Anthropic API:**
  - Analyse historical offer performance (views, claim rate, time-of-day, category) per business
  - Suggest optimal discount percentage and expiry window for a new offer at point of creation
  - Surfaced in Post Offer flow as an "AI Suggested" chip below the discount selector: "Based on your history, 30% expiring at 2 PM typically fills fastest."
- **Data inputs:** offer_events table, time of day, day of week, current footfall (optional: integrate a footfall data provider API)

### 6.6 Authentication
- **Supabase Auth** or **Firebase Authentication** for email/password + social sign-in (Apple, Google)
- Deep link handling for password reset emails (universal links / app links)

### 6.7 Image Storage
- **Supabase Storage** or **AWS S3 + CloudFront** for offer and business profile photos
- Server-side image optimisation (resize, compress, serve WebP) via CDN transform

---

## 7. MVP vs V2 Feature Prioritisation

### 7.1 MVP (Launch-Ready Core)

**Consumer App**
- [P0] Onboarding (name, email/password, location, category preferences)
- [P0] Home feed — live offers nearby, sorted by distance + time remaining
- [P0] Category filter on feed
- [P0] Offer detail screen — photo, description, business info, countdown, map thumbnail
- [P0] One-tap claim flow — confirmation + QR voucher + numeric code
- [P0] My Vouchers — Active and Redeemed tabs
- [P0] Push notification receipt (claim confirmation, expiry reminder)
- [P1] Map view of nearby offers
- [P1] Notification history screen
- [P1] Notification preferences by category + radius

**Retailer App**
- [P0] Onboarding — business name, category, address, photo, account
- [P0] Post Offer flow — photo, description, discount %, expiry time, max claims, go live
- [P0] Dashboard — active offers, recent claims, basic counts
- [P0] My Offers list — Live / Past tabs; pause / delete offer
- [P0] Offer Detail — claims list, Mark Redeemed action
- [P0] Push notification receipt (new claim, expiry warning)
- [P1] Analytics — views, claims, redemption rate for current week
- [P1] Profile / Settings — edit business details, notification toggles

**Backend / Infrastructure**
- [P0] Geo-radius query for offers (PostGIS or equivalent)
- [P0] Real-time claim counter (prevent over-claiming — use database-level atomic decrement)
- [P0] FCM push dispatch worker
- [P0] Offer auto-expiry job (cron marks offers expired at expiry_at)
- [P0] Image upload + CDN serving
- [P1] Basic analytics aggregation queries

### 7.2 V2 (Post-Launch)

**Consumer App**
- Save to Apple Wallet / Google Wallet (Passbook/Pkpass)
- Offer share via deep link
- Favourite businesses — "Follow" a business to receive all their offers
- Rating / review after redemption (star rating, short review)
- Discovery algorithm improvements (personalisation by redemption history)
- "Ending Soon" notification for saved offers

**Retailer App**
- Calendar integrations (Fresha, Booksy, Square, Google Calendar)
- Recurring offer templates (daily / weekly repeat)
- AI-suggested discount and timing at offer creation
- Multi-branch / multi-location support (chain businesses)
- Paid subscription tiers (featured placement in feed, unlimited offers per month)
- CSV export of analytics data

**Platform**
- Stripe Connect payment processing + deposit flow
- Platform fee and payout logic
- Fraud detection (claim velocity limits per consumer)
- Retailer verification / trust badge (verified business checkmark)
- Admin dashboard (internal tool for moderation and support)
- A/B testing infrastructure for feed ranking

---

## 8. Key Principles Reminders (for Lovable Briefing)

1. **Consumer urgency is core UX:** Countdown timers must be real-time (live updates, not stale renders). Scarcity labels, pulsing animations when < 10 min, and red colour on expiry cues are non-negotiable.
2. **Retailer posting in < 60 seconds:** The 3-screen Post Offer flow should be achievable in under 60 seconds from tab tap to "Go Live" confirmation. No friction, no gatekeeping.
3. **Mobile-first, no desktop breakpoints needed for MVP:** Optimise for 375–430 pt width screens (iPhone SE through iPhone Pro Max, standard Android range).
4. **Atomic claim prevention:** The backend must decrement `claims_count` and compare against `max_claims` atomically (e.g. `UPDATE offers SET claims_count = claims_count + 1 WHERE id = $1 AND claims_count < max_claims RETURNING id`) to prevent race conditions on popular offers.
5. **Offline graceful degradation:** If the consumer loses connectivity mid-session, already-loaded vouchers in My Vouchers should remain readable (cached locally) — they need to show them in-store.
