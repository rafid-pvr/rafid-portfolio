import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import content from '../content';
import Reveal from './Reveal';

const c = content.contact;

function HireModal({ onClose }) {
  const [topic, setTopic] = useState(c.topics[0]);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);
  const body = `Hi Rafid,\n\nI'm ${name || '...'} and I'm reaching out about: ${topic}.\n\n${msg}`;
  const mail = `mailto:${c.email}?subject=${encodeURIComponent(`Portfolio enquiry — ${topic}`)}&body=${encodeURIComponent(body)}`;
  const wa = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(body)}`;
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-labelledby="hire-title" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">×</button>
        <p className="mono eyebrow">Let’s talk</p>
        <h3 id="hire-title">What’s it about?</h3>
        <div className="topics">{c.topics.map((t) => <button key={t} className={t === topic ? 'on' : ''} onClick={() => setTopic(t)}>{t}</button>)}</div>
        <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></label>
        <label>Message<textarea rows="3" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="A few words…" /></label>
        <div className="actions">
          <a className="btn btn-gold" href={mail}>Send email ↗</a>
          <a className="btn btn-ghost" href={wa} target="_blank" rel="noreferrer">WhatsApp ↗</a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Contact({ hireOpen, setHireOpen }) {
  const items = [
    ['WhatsApp', c.whatsappLabel, `https://wa.me/${c.whatsapp}`],
    ['Instagram', c.instagramLabel, c.instagram],
    ['LinkedIn', content.person.name, c.linkedin],
    ['GitHub', '@rafid-pvr', c.github],
  ];
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact-head">
          <p className="mono eyebrow">05 — Contact</p>
          <h2>Need something <em>done right?</em></h2>
          <p className="muted">A job, a website, or accounting work — I’d love to hear from you.</p>
          <div className="actions">
            <button className="btn btn-gold" onClick={() => setHireOpen(true)}>Hire me ↗</button>
            <a className="btn btn-ghost" href={`mailto:${c.email}`}>{c.email}</a>
          </div>
        </Reveal>
        <div className="contact-grid">
          {items.map(([k, v, h], n) => (
            <Reveal key={k} delay={n * 0.06}>
              <a className="contact-item" href={h} target="_blank" rel="noreferrer"><span className="mono">{k}</span><strong>{v}</strong><b aria-hidden="true">↗</b></a>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>{hireOpen && <HireModal onClose={() => setHireOpen(false)} />}</AnimatePresence>
    </section>
  );
}
