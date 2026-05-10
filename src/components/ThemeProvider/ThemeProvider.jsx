import { useEffect } from 'react';
import { loadGoogleFont } from '../../utils/fontLoader';

export default function ThemeProvider({ config, children }) {
  useEffect(() => {
    const { theme, meta } = config;

    // Set page title
    document.title = meta.siteTitle;

    // Inject CSS custom properties into :root
    const root = document.documentElement;
    const c = theme.colors;
    root.style.setProperty('--color-primary',      c.primary);
    root.style.setProperty('--color-secondary',    c.secondary);
    root.style.setProperty('--color-accent',       c.accent);
    root.style.setProperty('--color-background',   c.background);
    root.style.setProperty('--color-text',         c.text);
    root.style.setProperty('--color-text-muted',   c.textMuted);
    root.style.setProperty('--color-nav-bg',       c.navBg);
    root.style.setProperty('--color-hero-overlay', c.heroOverlay);
    root.style.setProperty('--font-heading',       `"${theme.fonts.heading.family}"`);
    root.style.setProperty('--font-body',          `"${theme.fonts.body.family}"`);

    // Inject og meta tags
    const setMeta = (property, content) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };
    if (meta.siteDescription) setMeta('og:description', meta.siteDescription);
    if (meta.ogImageUrl)      setMeta('og:image', meta.ogImageUrl);
    setMeta('og:title', meta.siteTitle);

    // Load fonts
    const { heading, body } = theme.fonts;
    if (heading.source === 'google') loadGoogleFont(heading.family, heading.weights);
    if (body.source === 'google')    loadGoogleFont(body.family, body.weights);
  }, [config]);

  return children;
}
