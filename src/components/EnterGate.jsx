import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import content from '../content';

export default function EnterGate({ onEnter }) {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(reduce ? 100 : 0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let raf; const start = performance.now();
    const tick = (t) => {
      const p = Math.min(100, Math.round(((t - start) / 1700) * 100));
      setPct(p);
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const enter = () => { setLeaving(true); setTimeout(onEnter, reduce ? 0 : 650); };
  const ready = pct >= 100;

  return (
    <motion.div className="gate" animate={leaving ? { clipPath: 'inset(0 0 100% 0)' } : { clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.65, ease: [0.7, 0, 0.3, 1] }}>
      <div className="gate-card">
        <span className="gate-mark">{content.person.initials}</span>
        <p className="mono gate-label">Loading portfolio</p>
        <div className="gate-count" aria-live="polite">{String(pct).padStart(3, '0')}<small>%</small></div>
        <div className="gate-bar"><span style={{ width: `${pct}%` }} /></div>
        <button className="btn btn-gold gate-btn" onClick={enter} disabled={!ready} autoFocus>
          {ready ? 'Click to enter' : 'Preparing…'} <span aria-hidden="true">→</span>
        </button>
        <p className="mono gate-foot">{content.person.name} · {content.person.location}</p>
      </div>
    </motion.div>
  );
}
