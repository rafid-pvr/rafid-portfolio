import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import content from '../content';
import Reveal from './Reveal';

function Card({ p, n }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 15 });
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); };
  const reset = () => { mx.set(0.5); my.set(0.5); };
  return (
    <Reveal delay={n * 0.1}>
      <motion.article className={`project accent-${p.accent}`} style={{ rotateX: rx, rotateY: ry }} onPointerMove={move} onPointerLeave={reset}>
        <div className="project-top mono"><span>Project {String(n + 1).padStart(2, '0')}</span><span>{p.role}</span></div>
        <h3>{p.name}</h3>
        <p>{p.text}</p>
        <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        {p.live
          ? <a className="btn btn-gold btn-sm" href={p.live} target="_blank" rel="noreferrer">Visit live site <span aria-hidden="true">↗</span><span className="sr-only"> — {p.name}</span></a>
          : <span className="mono soon">Stay tuned</span>}
      </motion.article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal className="section-head">
          <p className="mono eyebrow">03 — Projects</p>
          <h2>Things I’ve <em>built.</em></h2>
        </Reveal>
        <div className="project-grid">{content.projects.map((p, n) => <Card key={p.name} p={p} n={n} />)}</div>
      </div>
    </section>
  );
}
