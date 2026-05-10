// ─────────────────────────────────────────────────────────────────────────────
// BRANDED TIMELINE — SITE CONFIGURATION
// ─────────────────────────────────────────────────────────────────────────────
// This is the ONLY file you need to edit to fully rebrand this template.
// Change colors, fonts, content, and media here. Never edit the components.
// ─────────────────────────────────────────────────────────────────────────────

export default {

  // ── METADATA ──────────────────────────────────────────────────────────────
  meta: {
    siteTitle: "50 Years of Innovation | Acme Corp",
    siteDescription: "A visual journey through the moments that made us who we are.",
    faviconUrl: "/assets/favicon.ico",
    ogImageUrl: "/assets/og-image.jpg",
  },

  // ── THEME ─────────────────────────────────────────────────────────────────
  theme: {
    colors: {
      primary:     "#1A1A2E",
      secondary:   "#16213E",
      accent:      "#E94560",
      background:  "#0F3460",
      text:        "#EAEAEA",
      textMuted:   "#9E9E9E",
      navBg:       "rgba(15, 52, 96, 0.95)",
      heroOverlay: "rgba(0, 0, 0, 0.5)",
    },
    fonts: {
      heading: {
        family:  "Playfair Display",
        weights: [700, 900],
        source:  "google",
      },
      body: {
        family:  "Inter",
        weights: [400, 500, 600],
        source:  "google",
      },
    },
    // "full" | "reduced" | "none"
    animations: "full",
  },

  // ── HERO ──────────────────────────────────────────────────────────────────
  hero: {
    // Use a self-hosted MP4 or a direct video URL.
    // For demo purposes, we use a free Pexels stock video URL.
    videoSrc:   "https://videos.pexels.com/video-files/3141207/3141207-uhd_2560_1440_25fps.mp4",
    posterSrc:  "/assets/hero-poster.jpg",
    videoLoop:  true,
    logoUrl:    null,
    logoAlt:    "Acme Corp",
    headline:   "50 Years of\nBuilding the Future",
    subheadline: "A journey through the moments that defined us.",
    cta: {
      show:         true,
      label:        "Explore the Story",
      scrollTarget: "era-founding",
    },
  },

  // ── NAVIGATION ────────────────────────────────────────────────────────────
  navigation: {
    show:   true,
    brand:  "Acme Corp",
    items: [
      { label: "The Founding",   sectionId: "era-founding" },
      { label: "First Decade",   sectionId: "era-growth" },
      { label: "Going Global",   sectionId: "era-global" },
      { label: "Digital Age",    sectionId: "era-digital" },
      { label: "Today",          sectionId: "era-today" },
    ],
  },

  // ── GLOBAL BACKGROUND ─────────────────────────────────────────────────────
  // Optional ambient layer behind the entire timeline scroll area.
  // type: "none" | "image" | "video" | "lottie"
  globalBackground: {
    type: "none",
    src:  null,
  },

  // ── TIMELINE ENTRIES (up to 24) ───────────────────────────────────────────
  entries: [
    {
      id:    "era-founding",
      date:  "1974",
      title: "Where It All Began",
      body:  "Founded in a garage in Palo Alto with nothing but ambition and a soldering iron, our first product shipped to twelve customers who believed in the vision before anyone else did. That belief changed everything.",
      background: {
        type:     "image",
        src:      "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1600",
        parallax: true,
      },
      media: {
        type:    "image",
        src:     "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt:     "Early team at work, 1974",
        caption: "The original team, Palo Alto, 1974",
      },
      accentOverride: null,
    },
    {
      id:    "era-growth",
      date:  "1982",
      title: "First Million in Revenue",
      body:  "Crossing the million-dollar mark felt impossible eighteen months earlier. We opened our first real office — four hundred square feet in downtown San Francisco — and hired a team of ten people who thought we were building something that mattered.",
      background: {
        type:     "none",
      },
      media: {
        type:    "youtube",
        src:     "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        caption: "Archive footage from the San Francisco office, 1982",
      },
      accentOverride: null,
    },
    {
      id:    "era-global",
      date:  "1991",
      title: "Going Global",
      body:  "Offices opened in London, Tokyo, and São Paulo within the same quarter. What had started as a Californian experiment was now a genuinely international conversation. We had to learn how to listen in three new languages simultaneously.",
      background: {
        type:     "image",
        src:      "https://images.pexels.com/photos/1098745/pexels-photo-1098745.jpeg?auto=compress&cs=tinysrgb&w=1600",
        parallax: true,
      },
      media: {
        type:    "image",
        src:     "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt:     "Global team photo, 1991",
        caption: "The London team on opening day, 1991",
      },
      accentOverride: "#00C9A7",
    },
    {
      id:    "era-digital",
      date:  "2004",
      title: "The Digital Transformation",
      body:  "We scrapped our entire legacy platform and rebuilt from the ground up in eighteen months. It was the hardest thing we ever did. It was also the decision that ensured we would still exist in 2024.",
      background: {
        type:     "none",
      },
      media: {
        type:    "vimeo",
        src:     "https://vimeo.com/824804225",
        caption: "Behind the rebuild: 18 months in 3 minutes",
      },
      accentOverride: null,
    },
    {
      id:    "era-today",
      date:  "Today",
      title: "What Comes Next",
      body:  "With 10,000 people across 40 countries, a product used by 200 million people, and a set of problems that keep us up at night in the best possible way — the next fifty years look even more interesting than the last.",
      background: {
        type:     "image",
        src:      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1600",
        parallax: true,
      },
      media: null,
      accentOverride: null,
    },
  ],

  // ── FOOTER ────────────────────────────────────────────────────────────────
  footer: {
    show:    true,
    brand:   "Acme Corp",
    tagline: "© 2024 Acme Corp. All rights reserved.",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use",   href: "#" },
      { label: "Contact",        href: "mailto:hello@acme.com" },
    ],
  },
};
