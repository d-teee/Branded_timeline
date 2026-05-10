import { useRef, useEffect } from 'react';
import { animateSpineDraw } from '../../utils/gsapAnimations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import TimelineEntry from '../TimelineEntry/TimelineEntry';
import styles from './Timeline.module.css';

export default function Timeline({ entries, animationSetting }) {
  const timelineRef = useRef(null);
  const spineRef    = useRef(null);
  const reduced     = useReducedMotion(animationSetting);

  useEffect(() => {
    if (reduced || !spineRef.current || !timelineRef.current) return;
    animateSpineDraw(spineRef.current, timelineRef.current);
  }, [reduced]);

  return (
    <section
      ref={timelineRef}
      className={styles.timeline}
      aria-label="Timeline"
    >
      {/* Animated vertical spine */}
      <div className={styles.spineWrap} aria-hidden="true">
        <div ref={spineRef} className={styles.spine} />
      </div>

      <div className={styles.entries}>
        {entries.map((entry, index) => (
          <TimelineEntry
            key={entry.id}
            entry={entry}
            index={index}
            animationSetting={animationSetting}
          />
        ))}
      </div>
    </section>
  );
}
