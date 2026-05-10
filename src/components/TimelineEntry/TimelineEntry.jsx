import { useRef, useEffect } from 'react';
import { animateEntryEntrance, animateEntryParallax } from '../../utils/gsapAnimations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import LottiePlayer from '../LottiePlayer/LottiePlayer';
import MediaBlock from '../MediaBlock/MediaBlock';
import styles from './TimelineEntry.module.css';

export default function TimelineEntry({ entry, index, animationSetting }) {
  const cardRef  = useRef(null);
  const dotRef   = useRef(null);
  const dateRef  = useRef(null);
  const bgImgRef = useRef(null);
  const entryRef = useRef(null);
  const reduced  = useReducedMotion(animationSetting);

  // Even-index entries: card on right, date on left
  const isEven      = index % 2 === 0;
  const accentColor = entry.accentOverride || null;

  useEffect(() => {
    if (reduced) return;

    const tl = animateEntryEntrance(cardRef.current, dotRef.current, dateRef.current, isEven);

    if (
      entry.background?.type === 'image' &&
      entry.background?.parallax &&
      bgImgRef.current
    ) {
      animateEntryParallax(bgImgRef.current, entryRef.current);
    }

    return () => {
      tl?.scrollTrigger?.kill();
      tl?.kill();
    };
  }, [reduced, isEven]);

  const dotStyle  = accentColor ? { background: accentColor, boxShadow: `0 0 0 2px ${accentColor}` } : {};
  const dateStyle = accentColor ? { color: accentColor } : {};

  // Layout: even → [date | dot | card], odd → [card | dot | date]
  const dateCol = isEven ? styles.left  : styles.right;
  const cardCol = isEven ? styles.right : styles.left;

  return (
    <article
      id={entry.id}
      ref={entryRef}
      className={styles.entry}
      aria-label={`${entry.date}: ${entry.title}`}
    >
      {/* Per-entry background */}
      {entry.background?.type && entry.background.type !== 'none' && entry.background.src && (
        <div className={styles.bg} aria-hidden="true">
          {entry.background.type === 'image' && (
            <>
              <img
                ref={bgImgRef}
                className={styles.bgImage}
                src={entry.background.src}
                alt=""
                loading="lazy"
              />
              <div className={styles.bgOverlay} />
            </>
          )}
          {entry.background.type === 'lottie' && (
            <>
              <LottiePlayer
                src={entry.background.src}
                mode="background"
                loop={entry.background.loop !== false}
                autoplay={entry.background.autoplay !== false}
                speed={entry.background.speed || 1}
              />
              <div className={styles.bgOverlay} />
            </>
          )}
        </div>
      )}

      {/* Two-column layout */}
      <div className={styles.layout}>

        {/* Date label */}
        <div className={`${styles.dateWrap} ${dateCol}`}>
          <time ref={dateRef} className={styles.date} style={dateStyle} dateTime={entry.date}>
            {entry.date}
          </time>
        </div>

        {/* Spine connector dot */}
        <div className={styles.dotWrap}>
          <div ref={dotRef} className={styles.dot} style={dotStyle} />
        </div>

        {/* Content card */}
        <div ref={cardRef} className={`${styles.card} ${cardCol}`}>
          <h2 className={styles.title}>{entry.title}</h2>
          <p className={styles.body}>{entry.body}</p>
          {entry.media && (
            <div className={styles.mediaWrap}>
              <MediaBlock media={entry.media} />
            </div>
          )}
        </div>

      </div>
    </article>
  );
}
