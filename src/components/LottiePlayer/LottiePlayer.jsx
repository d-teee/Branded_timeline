import { useRef, useEffect } from 'react';
import { loadLottie, destroyLottie } from '../../utils/lottieLoader';
import styles from './LottiePlayer.module.css';

// mode: "inline" | "background"
export default function LottiePlayer({ src, mode = 'inline', loop = true, autoplay = true, speed = 1 }) {
  const containerRef = useRef(null);
  const animRef      = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !src) return;

    animRef.current = loadLottie({
      container: containerRef.current,
      src,
      loop,
      autoplay,
      speed,
    });

    // Pause when out of view to save CPU
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!animRef.current) return;
        if (entry.isIntersecting) {
          animRef.current.play();
        } else {
          animRef.current.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      destroyLottie(animRef.current);
      animRef.current = null;
    };
  }, [src, loop, autoplay, speed]);

  return (
    <div
      ref={containerRef}
      className={mode === 'background' ? styles.background : styles.inline}
      aria-hidden="true"
    />
  );
}
