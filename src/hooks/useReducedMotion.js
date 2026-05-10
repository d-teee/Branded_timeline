import { useState, useEffect } from 'react';

export function useReducedMotion(configOverride) {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (configOverride === 'none') return true;
  if (configOverride === 'reduced') return prefersReduced;
  return prefersReduced;
}
