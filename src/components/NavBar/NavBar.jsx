import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import ScrollToPlugin from 'gsap/ScrollToPlugin';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { animateNavIn } from '../../utils/gsapAnimations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './NavBar.module.css';

gsap.registerPlugin(ScrollToPlugin);

export default function NavBar({ navigation, animationSetting }) {
  const navRef  = useRef(null);
  const reduced = useReducedMotion(animationSetting);

  const sectionIds  = navigation.items.map((i) => i.sectionId);
  const activeId    = useScrollSpy(sectionIds);

  // Slide the nav in once the user scrolls past 60% of viewport height
  useEffect(() => {
    if (!navRef.current) return;

    if (reduced) {
      gsap.set(navRef.current, { yPercent: 0, opacity: 1 });
      return;
    }

    const threshold = window.innerHeight * 0.6;
    let shown = false;

    function onScroll() {
      if (!shown && window.scrollY > threshold) {
        shown = true;
        animateNavIn(navRef.current);
        window.removeEventListener('scroll', onScroll);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const scrollTo = useCallback((sectionId) => {
    gsap.to(window, {
      duration: reduced ? 0 : 1.1,
      scrollTo: { y: `#${sectionId}`, offsetY: 60 },
      ease: 'power3.inOut',
    });
  }, [reduced]);

  if (!navigation.show) return null;

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Timeline navigation">
      {navigation.brand && (
        <span className={styles.brand}>{navigation.brand}</span>
      )}
      <ul className={styles.items} role="list">
        {navigation.items.map((item) => (
          <li
            key={item.sectionId}
            className={`${styles.item} ${activeId === item.sectionId ? styles.active : ''}`}
          >
            <button
              onClick={() => scrollTo(item.sectionId)}
              aria-label={`Jump to ${item.label}`}
              aria-current={activeId === item.sectionId ? 'location' : undefined}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
