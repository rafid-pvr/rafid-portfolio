import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import content from '../content';
import useIsMobile from '../useIsMobile';

function Door({ skill, n }) {
  const [open, setOpen] = useState(false);
  const hover = (v) => (e) => e.pointerType === 'mouse' && setOpen(v);
  return (
    <div className={`door ${open ? 'open' : ''}`} style={{ '--door': skill.color }} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <span className="door-lamp" aria-hidden="true" />
      <div className="door-frame">
        <div className="door-room">
          <span className="mono door-tag">{String(n + 1).padStart(2, '0')} · {skill.tag}</span>
          <h3>{skill.title}</h3>
          <p>{skill.text}</p>
          <ul>{skill.items.map((it) => <li key={it}>{it}</li>)}</ul>
        </div>
        <button className="door-panel" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="door-inset" aria-hidden="true" />
          <span className="door-plate">{skill.title}</span>
          <span className="door-knob" aria-hidden="true" />
          <span className="door-key" aria-hidden="true" />
          <span className="door-shade" aria-hidden="true" />
        </button>
      </div>
      <span className="door-step mono" aria-hidden="true">{open ? 'Close' : 'Open'} the door</span>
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
          <h2>Every skill has <em>its own door.</em></h2>
          <p className="muted">{pinned ? 'Scroll along the wall · hover or click a door' : 'Swipe along the wall · tap a door to open it'}</p>
        </div>
        <motion.div className="doors-track" ref={track} style={pinned ? { x } : undefined}>
          {content.skills.map((s, n) => <Door key={s.title} skill={s} n={n} />)}
        </motion.div>
      </div>
    </section>
  );
}
