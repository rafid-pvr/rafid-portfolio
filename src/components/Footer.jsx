import { useEffect, useState } from 'react';
import content from '../content';

const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());

export default function Footer() {
  const [time, setTime] = useState(fmt);
  useEffect(() => { const t = setInterval(() => setTime(fmt()), 1000); return () => clearInterval(t); }, []);
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#top" className="brand"><span className="brand-mark">{content.person.initials}</span><span>Mohammed <b>Rafid</b></span></a>
          <p className="muted">Accounting × Business × Web × AI</p>
        </div>
        <div className="status mono">
          <p><i className="dot" /> {content.person.available}</p>
          <p>Abu Dhabi · <span>{time}</span> GST</p>
        </div>
        <nav className="footer-links">
          <a href="#skills">Skills</a><a href="#story">Story</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
      </div>
      <div className="container footer-bottom mono"><span>© {new Date().getFullYear()} {content.person.name}</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
