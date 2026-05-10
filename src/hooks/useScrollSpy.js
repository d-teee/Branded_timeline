import { useState, useEffect, useRef } from 'react';

// Returns the id of whichever observed section is most visible
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || null);
  const observerRef = useRef(null);

  useEffect(() => {
    if (!sectionIds.length) return;

    const visibilityMap = {};

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap[entry.target.id] = entry.intersectionRatio;
        });

        // Pick the section with the highest intersection ratio
        let bestId = null;
        let bestRatio = 0;
        sectionIds.forEach((id) => {
          const ratio = visibilityMap[id] || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: '-10% 0px -70% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [sectionIds.join(',')]);

  return activeId;
}
