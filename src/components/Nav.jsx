import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import content from '../content';

const links = [['Skills', '#skills'], ['Story', '#story'], ['Projects', '#projects'], ['Resume', '#resume'], ['Contact', '#contact']];

export default function Nav({ onHire }) {
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <motion.div className="nav-progress" style={{ scaleX: scrollYProgress }} />
      <div className="container nav-inner">
        <a href="#top" className="brand"><span className="brand-mark">{content.person.initials}</span><span>Mohammed <b>Rafid</b></span></a>
        <button className={`menu ${open ? 'open' : ''}`} aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <button className="btn btn-gold btn-sm" onClick={() => { setOpen(false); onHire(); }}>Hire me</button>
        </nav>
      </div>
    </header>
  );
}
