# Branded Timeline — Template

A premium, scroll-driven timeline website template. Fully configurable via a single file. Built with React + Vite, GSAP ScrollTrigger, and lottie-web.

---

## Getting Started

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production bundle → /dist
npm run preview    # serve /dist at http://localhost:4173
```

---

## Reskinning a Client Site

**Everything is controlled by one file:** `src/config/site.config.js`

You never need to touch a component. Open the config, change what the client needs, save, and the site updates instantly (HMR in dev mode).

### 1. Brand Colors

```js
theme: {
  colors: {
    primary:   "#1A1A2E",   // large background blocks
    accent:    "#E94560",   // CTA buttons, active nav, spine dots
    text:      "#EAEAEA",   // body text
    // ... etc
  }
}
```

Change `accent` to the client's brand color and watch the whole site update.

### 2. Fonts

```js
fonts: {
  heading: { family: "Playfair Display", weights: [700, 900], source: "google" },
  body:    { family: "Inter",            weights: [400, 500], source: "google" },
}
```

Use any [Google Fonts](https://fonts.google.com) name. The template fetches and applies it automatically. For self-hosted fonts, set `source: "self-hosted"` and host the `.woff2` file in `/public/assets/fonts/`.

### 3. Hero Video

```js
hero: {
  videoSrc: "/assets/hero-video.mp4",   // place in /public/assets/
  posterSrc: "/assets/hero-poster.jpg", // shown while video loads
  headline: "Your Headline Here",
  subheadline: "Your subheadline.",
}
```

**Video format:** MP4 with H.264 codec. Keep it under 30 seconds and under 20MB for fast loading. Muted autoplay is required by browsers — design your hero video to work without sound.

### 4. Timeline Entries (up to 24)

Each entry supports:

```js
{
  id:    "unique-id",          // must match a navigation sectionId
  date:  "1974",               // any string
  title: "Section Title",
  body:  "Paragraph copy...",
  background: {
    type:     "image",         // "none" | "image" | "lottie"
    src:      "/assets/...",
    parallax: true,            // parallax scroll effect on background image
  },
  media: {
    type:    "image",          // "image" | "video" | "youtube" | "vimeo" | "lottie"
    src:     "/assets/...",    // or a YouTube/Vimeo URL
    alt:     "Description",
    caption: "Caption text",
  },
  accentOverride: "#FFD700",   // per-entry accent colour (optional)
}
```

Set `media: null` for entries with no media block.

### 5. Navigation

```js
navigation: {
  items: [
    { label: "The Beginning", sectionId: "era-1970s" },
    // ...
  ]
}
```

`sectionId` must exactly match the `id` of the corresponding timeline entry.

### 6. Lottie Animations

Upload your `.json` Lottie file to `/public/assets/lottie/`. Then reference it:

```js
// As a background on an entry:
background: { type: "lottie", src: "/assets/lottie/particles.json", loop: true }

// As inline media inside an entry card:
media: { type: "lottie", src: "/assets/lottie/logo-reveal.json", loop: false }
```

**Lottie export settings (Bodymovin/After Effects):** Keep files under 500KB. Avoid embedded raster images — use vector shapes only for best performance.

### 7. Disabling Animations

```js
theme: {
  animations: "none",   // "full" | "reduced" | "none"
}
```

`"reduced"` respects the user's OS accessibility preference (`prefers-reduced-motion`). `"none"` disables all animations globally.

---

## Asset Preparation Guide

| Asset | Recommended format | Max size |
|---|---|---|
| Hero video | MP4 (H.264), 1920×1080 | 20MB |
| Hero poster | JPG, 1920×1080 | 300KB |
| Entry images | JPG/WebP, 1200px wide | 400KB |
| Entry videos | MP4 (H.264), 1280×720 | 10MB |
| Lottie files | JSON (vector only) | 500KB |
| Logo | SVG preferred | — |

Place all assets in `/public/assets/`. Reference them as `/assets/filename.ext` in the config.

---

## Deployment

### Netlify (recommended for clients)
1. Run `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)
3. Share the URL

### Vercel
```bash
npx vercel --prod
```

### GitHub Pages
Add to `vite.config.js`:
```js
base: '/your-repo-name/'
```
Then push `dist/` to the `gh-pages` branch.

### FTP / Shared Hosting
Upload the contents of `dist/` to your `public_html` folder.

---

## Common Issues

**Video won't autoplay on mobile**
All hero videos must be `muted` and have `playsInline`. Both attributes are already set in the Hero component — if using a custom video element elsewhere, add both.

**Lottie file too large**
Re-export from Bodymovin with "Glyphs as Shapes" enabled and no embedded images. Use [lottiefiles.com/tools/lottie-compressor](https://lottiefiles.com/tools/lottie-compressor) to compress.

**Google Fonts not loading**
Ensure the font name matches Google Fonts exactly (e.g. `"Playfair Display"` not `"playfair-display"`). Check the browser network tab for the fonts.googleapis.com request.

**Nav bar not appearing**
The nav slides in when the user scrolls 60% past the hero. In production, check that `hero.cta.scrollTarget` matches an entry `id`. In dev, GSAP ScrollTrigger can be sensitive to page height on first load — a hard refresh resolves it.

---

## Licensing Note

This template uses [GSAP](https://gsap.com). The free tier covers personal and most commercial projects. If you are reselling this template as a product or white-labelling it, review [GSAP's licensing](https://gsap.com/licensing/) — a Business Green Sock license ($199/yr) may be required.
