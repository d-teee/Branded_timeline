// ─────────────────────────────────────────────────────────────────────────────
// EXAMPLE 2 — "NovaTech: A Decade of Disruption"
// Light theme, different fonts, different content.
// To use: copy this file's export default into site.config.js
// ─────────────────────────────────────────────────────────────────────────────

export default {

  meta: {
    siteTitle: "A Decade of Disruption | NovaTech",
    siteDescription: "Ten years of building what's next.",
    faviconUrl: "/assets/favicon.ico",
    ogImageUrl: "/assets/og-image.jpg",
  },

  theme: {
    colors: {
      primary:     "#F8F9FA",
      secondary:   "#FFFFFF",
      accent:      "#0066FF",
      background:  "#EEF2FF",
      text:        "#0D1117",
      textMuted:   "#6B7280",
      navBg:       "rgba(248, 249, 250, 0.96)",
      heroOverlay: "rgba(0, 0, 0, 0.35)",
    },
    fonts: {
      heading: {
        family:  "Roboto Condensed",
        weights: [700, 900],
        source:  "google",
      },
      body: {
        family:  "Source Sans 3",
        weights: [400, 600],
        source:  "google",
      },
    },
    animations: "full",
  },

  hero: {
    videoSrc:    "https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_30fps.mp4",
    posterSrc:   "/assets/hero-poster.jpg",
    videoLoop:   true,
    logoUrl:     null,
    logoAlt:     "NovaTech",
    headline:    "A Decade of\nDisruption",
    subheadline: "Ten years of shipping the products that changed the industry.",
    cta: {
      show:         true,
      label:        "Our Story",
      scrollTarget: "chapter-1",
    },
  },

  navigation: {
    show:  true,
    brand: "NovaTech",
    items: [
      { label: "Origins",     sectionId: "chapter-1" },
      { label: "First Exit",  sectionId: "chapter-2" },
      { label: "Series A",    sectionId: "chapter-3" },
      { label: "Platform",    sectionId: "chapter-4" },
      { label: "Next",        sectionId: "chapter-5" },
    ],
  },

  globalBackground: {
    type: "none",
    src:  null,
  },

  entries: [
    {
      id:    "chapter-1",
      date:  "2014",
      title: "Two People and a Problem",
      body:  "We started NovaTech in a co-working space in Berlin with one conviction: enterprise software didn't have to feel like it was designed in 2003. We were wrong about a lot of things, and right about that one.",
      background: {
        type:     "image",
        src:      "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1600",
        parallax: true,
      },
      media: {
        type:    "image",
        src:     "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt:     "Original Berlin co-working space, 2014",
        caption: "The original team, Berlin, 2014",
      },
      accentOverride: null,
    },
    {
      id:    "chapter-2",
      date:  "2017",
      title: "Acquired for $40M",
      body:  "Three years in, we sold our first product to Apex Corp for $40 million. We could have stopped. Instead, we used the capital to start over with a harder problem and a bigger vision.",
      background: { type: "none" },
      media: {
        type:    "youtube",
        src:     "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        caption: "The announcement that changed everything",
      },
      accentOverride: "#FF6B35",
    },
    {
      id:    "chapter-3",
      date:  "2019",
      title: "€80M Series A",
      body:  "We raised €80 million in our Series A from Sequoia and Index. More importantly, we hired the 50 people who would define the next chapter of the company.",
      background: {
        type:     "image",
        src:      "https://images.pexels.com/photos/1098745/pexels-photo-1098745.jpeg?auto=compress&cs=tinysrgb&w=1600",
        parallax: true,
      },
      media: null,
      accentOverride: null,
    },
    {
      id:    "chapter-4",
      date:  "2021",
      title: "The Platform Launch",
      body:  "We launched the NovaTech Platform to 5,000 beta users on a Tuesday morning. By Friday we had 50,000. We hadn't anticipated that. Nobody slept for three weeks.",
      background: { type: "none" },
      media: {
        type:    "vimeo",
        src:     "https://vimeo.com/824804225",
        caption: "Launch day — inside the war room",
      },
      accentOverride: null,
    },
    {
      id:    "chapter-5",
      date:  "2024",
      title: "What We're Building Now",
      body:  "500,000 users. 28 countries. One mission: make complex work feel effortless. The next decade starts today.",
      background: {
        type:     "image",
        src:      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1600",
        parallax: true,
      },
      media: null,
      accentOverride: null,
    },
  ],

  footer: {
    show:    true,
    brand:   "NovaTech",
    tagline: "© 2024 NovaTech GmbH. All rights reserved.",
    links: [
      { label: "Privacy",  href: "#" },
      { label: "Imprint",  href: "#" },
      { label: "Contact",  href: "mailto:hello@novatech.io" },
    ],
  },
};
