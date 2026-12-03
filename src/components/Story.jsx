import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import content from '../content';
import Reveal from './Reveal';

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const total = content.timeline.length;
  return (
    <section id="story" className="section story">
      <div className="container story-grid">
        <Reveal className="story-head">
          <p className="mono eyebrow">02 — My story</p>
          <h2>From the books <br /><em>to the browser.</em></h2>
          <img className="story-photo" src={content.person.photo2} alt="" loading="lazy" />
        </Reveal>
        <ol className="timeline" ref={ref}>
          <motion.span className="timeline-fill" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          {content.timeline.map((t, n) => (
            <Reveal as="li" key={t.title} className="tl-item" delay={0.05}>
              <span className="mono tl-no">{String(n + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}</span>
              <span className="mono tl-year">{t.year}</span>
              <h3>{t.title}</h3>
              <p className="tl-place">{t.place}</p>
              <p className="muted">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
