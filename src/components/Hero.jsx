import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import content from '../content';
import useIsMobile from '../useIsMobile';

const Scene3D = lazy(() => import('./Scene3D'));
const { person, roles, stats } = content;

const hasWebGL = () => {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); }
  catch { return false; }
};

const rise = (d = 0) => ({ initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: [0.2, 0.7, 0.2, 1] } });

export default function Hero({ entered, onHire }) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const [webgl] = useState(hasWebGL);
  const [lit, setLit] = useState(false);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, [reduce]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 80, damping: 18 });
  const py = useSpring(useTransform(my, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 18 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };

  if (!entered) return <section className="hero" id="top" />;

  return (
    <section className="hero" id="top" onPointerMove={mobile ? undefined : move}>
      {!reduce && !mobile && webgl && (
        <div className="hero-3d" aria-hidden="true"><Suspense fallback={null}><Scene3D /></Suspense></div>
      )}
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p {...rise(0.1)} className="pill"><i className="dot" /> {person.available}</motion.p>
          <motion.p {...rise(0.2)} className="mono hello">Hi, I’m {person.name}</motion.p>
          <motion.h1 {...rise(0.3)}>
            <span className="h1-line">I keep the numbers</span>
            <span className="h1-line">right — and build</span>
            <span className="h1-line"><em>what’s next.</em></span>
          </motion.h1>
          <motion.div {...rise(0.45)} className="role-ticker" aria-live="polite">
            <span className="mono">Currently:</span>
            <span className="role-window">
              <AnimatePresence mode="wait">
                <motion.b key={roles[i]} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.4 }}>{roles[i]}</motion.b>
              </AnimatePresence>
            </span>
          </motion.div>
          <motion.p {...rise(0.55)} className="lead">{person.intro}</motion.p>
          <motion.div {...rise(0.65)} className="actions">
            <button className="btn btn-gold" onClick={onHire}>Hire me <span aria-hidden="true">↗</span></button>
            <a className="btn btn-ghost" href="#projects">See my work <span aria-hidden="true">↓</span></a>
          </motion.div>
        </div>
        <motion.div className="cutout-wrap" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}>
          <motion.div
            className={`cutout-stack ${lit ? 'lit' : ''}`}
            style={reduce || mobile ? undefined : { x: px, y: py }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              if (!lit) setLit(true);
            }}
            onPointerLeave={() => setLit(false)}
          >
            <img className="cutout" src={person.cutout} alt={`${person.name} in a suit`} />
            <img className="cutout cutout-color" src={person.cutoutColor} alt="" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
      <div className="container stats">
        {stats.map((s, n) => (
          <motion.div key={s.label} className="stat" {...rise(0.8 + n * 0.08)}>
            <strong>{s.value}</strong><span>{s.label}</span>
          </motion.div>
        ))}
      </div>
      <a className="scroll-cue mono" href="#skills">Scroll to explore <i aria-hidden="true" /></a>
    </section>
  );
}
