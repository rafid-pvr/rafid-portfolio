import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import content from '../content';
import useIsMobile from '../useIsMobile';

function Door({ skill, n }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`door ${open ? 'open' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}>
      <div className="door-room">
        <span className="mono door-tag">{skill.tag}</span>
        <p>{skill.text}</p>
        <ul>{skill.items.map((it) => <li key={it}>{it}</li>)}</ul>
      </div>
      <button className="door-panel" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="mono door-no">{String(n + 1).padStart(2, '0')}</span>
        <span className="door-title">{skill.title}</span>
        <span className="door-knob" aria-hidden="true" />
        <span className="mono door-hint">{open ? 'Close' : 'Open'} ↗</span>
      </button>
    </div>
  );
}

export default function DoorWall() {
  const mobile = useIsMobile(900);
  const reduce = useReducedMotion();
  const wrap = useRef(null), track = useRef(null);
  const [dist, setDist] = useState(0);
  useLayoutEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 64));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const pinned = !mobile && !reduce;

  return (
    <section id="skills" className="doors-section" ref={wrap} style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={pinned ? 'doors-sticky' : 'doors-static'}>
        <div className="container doors-head">
          <p className="mono eyebrow">01 — Skills</p>
          <h2>My work, <em>one door</em> per skill.</h2>
          <p className="muted">{pinned ? 'Scroll along the wall · hover or click a door' : 'Swipe along the wall · tap a door to open it'}</p>
        </div>
        <motion.div className="doors-track" ref={track} style={pinned ? { x } : undefined}>
          {content.skills.map((s, n) => <Door key={s.title} skill={s} n={n} />)}
        </motion.div>
      </div>
    </section>
  );
}
