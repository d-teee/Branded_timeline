import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Hero text entrance — called once on mount
export function animateHeroEntrance(logo, headline, subline, cta) {
  const targets = [logo, headline, subline, cta].filter(Boolean);
  gsap.from(targets, {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out',
    delay: 0.3,
  });
}

// Hero exit on scroll — scrubs out as user leaves hero
export function animateHeroExit(overlayEl, videoEl, heroEl) {
  ScrollTrigger.create({
    trigger: heroEl,
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
    onUpdate: (self) => {
      const p = self.progress;
      if (overlayEl) gsap.set(overlayEl, { opacity: 1 - p * 0.8 });
      if (videoEl)   gsap.set(videoEl,   { scale: 1 + p * 0.08 });
    },
  });
}

// Timeline spine draw — scaleY from 0→1 as timeline scrolls into view
export function animateSpineDraw(spineEl, timelineEl) {
  gsap.fromTo(
    spineEl,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: timelineEl,
        start: 'top 80%',
        end: 'bottom 80%',
        scrub: 1,
      },
    }
  );
}

// Timeline entry entrance — slide in from left or right
export function animateEntryEntrance(cardEl, dotEl, dateEl, isEven) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: cardEl,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  });

  tl.from(dateEl, { y: 15, opacity: 0, duration: 0.4, ease: 'power2.out' }, 0)
    .from(dotEl,  { scale: 0, opacity: 0, duration: 0.4, ease: 'back.out(1.7)' }, 0.1)
    .from(cardEl, {
      x: isEven ? -60 : 60,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
    }, 0.15);

  return tl;
}

// Parallax on a background image within an entry
export function animateEntryParallax(bgEl, triggerEl) {
  gsap.fromTo(
    bgEl,
    { yPercent: -15 },
    {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    }
  );
}

// NavBar slide-in — fires once when user scrolls past threshold
export function animateNavIn(navEl) {
  gsap.fromTo(
    navEl,
    { yPercent: -100, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
  );
}

// Kill all ScrollTriggers and tweens associated with a set of elements
export function killAnimations(elements) {
  elements.filter(Boolean).forEach((el) => {
    gsap.killTweensOf(el);
    ScrollTrigger.getAll()
      .filter((st) => st.trigger === el || st.pin === el)
      .forEach((st) => st.kill());
  });
}
