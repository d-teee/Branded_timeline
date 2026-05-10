import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollToPlugin from 'gsap/ScrollToPlugin';
import { animateHeroEntrance, animateHeroExit } from '../../utils/gsapAnimations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function Hero({ hero, animationSetting }) {
  const heroRef     = useRef(null);
  const videoRef    = useRef(null);
  const overlayRef  = useRef(null);
  const logoRef     = useRef(null);
  const headlineRef = useRef(null);
  const sublineRef  = useRef(null);
  const ctaRef      = useRef(null);
  const reduced     = useReducedMotion(animationSetting);

  useEffect(() => {
    if (reduced) return;

    animateHeroEntrance(
      logoRef.current,
      headlineRef.current,
      sublineRef.current,
      ctaRef.current
    );

    animateHeroExit(overlayRef.current, videoRef.current, heroRef.current);

    return () => {
      ScrollTrigger.getAll()
        .filter((st) => st.trigger === heroRef.current)
        .forEach((st) => st.kill());
    };
  }, [reduced]);

  function handleCta() {
    if (!hero.cta?.scrollTarget) return;
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: `#${hero.cta.scrollTarget}`, offsetY: 60 },
      ease: 'power3.inOut',
    });
  }

  return (
    <section className={styles.hero} ref={heroRef} aria-label="Introduction">

      {/* Background video */}
      {hero.videoSrc ? (
        <video
          ref={videoRef}
          className={styles.videoBg}
          src={hero.videoSrc}
          poster={hero.posterSrc}
          autoPlay
          muted
          loop={hero.videoLoop !== false}
          playsInline
          aria-hidden="true"
          preload="auto"
        />
      ) : hero.posterSrc ? (
        <img
          className={styles.posterFallback}
          src={hero.posterSrc}
          alt=""
          aria-hidden="true"
        />
      ) : null}

      {/* Scrim overlay */}
      <div className={styles.overlay} ref={overlayRef} aria-hidden="true" />

      {/* Hero content */}
      <div className={styles.content}>
        {hero.logoUrl && (
          <img
            ref={logoRef}
            className={styles.logo}
            src={hero.logoUrl}
            alt={hero.logoAlt || ''}
          />
        )}

        <h1 ref={headlineRef} className={styles.headline}>
          {hero.headline}
        </h1>

        {hero.subheadline && (
          <p ref={sublineRef} className={styles.subheadline}>
            {hero.subheadline}
          </p>
        )}

        {hero.cta?.show && (
          <button
            ref={ctaRef}
            className={styles.cta}
            onClick={handleCta}
            aria-label={`Scroll to ${hero.cta.label}`}
          >
            {hero.cta.label}
          </button>
        )}
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
