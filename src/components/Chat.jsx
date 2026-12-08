import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import content from '../content';

// A simple assistant that only answers from the facts on this site.
export function answer(q) {
  const s = q.toLowerCase();
  const c = content.contact;
  if (/study|educat|degree|bba|college|universit|qualif/.test(s)) return 'Rafid holds a BBA (2022–2025, First Class) from IKTM Arts & Science College under the University of Calicut, and has a Tally certificate.';
  if (/nottica|studio|founder|invitation/.test(s)) return 'Rafid is the founder of nottica.in — a web design studio and digital invitation platform he designed and built himself. Visit https://nottica.in';
  if (/zatoon|company|where.*work|job|current|experience/.test(s)) return 'Rafid works at Zatoon Gharbia Foodstuff LLC SPC in Abu Dhabi, handling accounts, sales and purchasing and managing day-to-day operations, including supervising 11 staff. He also built the company’s website.';
  if (/juke|smoothie/.test(s)) return 'Juke — Smoothies & Shakes is Rafid’s own smoothie brand. He designed and built its website in React: https://juke-smoothie.vercel.app/';
  if (/project|portfolio|work|web|site|react|html|design|build/.test(s)) return `Rafid has built ${content.projects.filter((p) => p.live).length} live websites: ${content.projects.filter((p) => p.live).map((p) => p.name).join(', ')}. He works with HTML, CSS, JavaScript and React, and publishes with GitHub and Vercel. See the Projects section for links.`;
  if (/tally|account|excel|invoice|cash|bank/.test(s)) return 'He uses Tally for accounting entries, invoice checking, billing and purchase records, and handles cash and bank transactions. He also has working knowledge of Excel.';
  if (/sale|purchas|supplier|customer|operation/.test(s)) return 'He drives B2B sales of foodstuff, frozen and disposable products to supermarkets, hotels and restaurants, negotiates with suppliers, creates purchase orders and runs daily operations.';
  if (/ai|chatgpt|claude|automat/.test(s)) return 'Yes — Rafid uses AI tools such as ChatGPT and Claude every day to build websites, plan and automate, and he is exploring AI for accounting and business.';
  if (/canva|video|premiere|after effects|creative|instagram|marketing|ads/.test(s)) return 'He creates designs in Canva Pro, edits videos with Premiere Pro and After Effects templates, and grows brands with Instagram reels and Meta ads.';
  if (/skill|tool/.test(s)) return `His skills: ${content.skills.map((k) => k.title).join(', ')}.`;
  if (/contact|email|phone|whatsapp|reach|hire/.test(s)) return `Email ${c.email} or WhatsApp ${c.whatsappLabel}. You can also use the “Hire me” button.`;
  if (/language/.test(s)) return `Languages: ${content.languages}.`;
  if (/who|about|rafid/.test(s)) return `${content.person.name} — ${content.person.intro}`;
  return 'I can tell you about Rafid’s experience, education, skills, projects (nottica.in, Zatoon Gharbia website) or how to contact him. What would you like to know?';
}

const quick = ['Who is Rafid?', 'What did he study?', 'What is NOTTICA?'];

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ who: 'bot', text: 'Hi! Ask me anything about Rafid — work, skills, projects or contact.' }]);
  const [val, setVal] = useState('');
  const list = useRef(null);
  useEffect(() => { if (list.current) list.current.scrollTop = list.current.scrollHeight; }, [msgs]);
  const ask = (q) => { if (!q.trim()) return; setMsgs((m) => [...m, { who: 'user', text: q }, { who: 'bot', text: answer(q) }]); setVal(''); };
  return (
    <>
      <button className="chat-btn" aria-expanded={open} onClick={() => setOpen(!open)}><span aria-hidden="true">✦</span> Ask Rafid’s AI</button>
      <AnimatePresence>
        {open && (
          <motion.aside className="chat" aria-label="Ask Rafid's AI" initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}>
            <div className="chat-head"><span className="mono"><i className="dot" /> Rafid’s AI</span><button onClick={() => setOpen(false)} aria-label="Close chat">×</button></div>
            <div className="chat-list" ref={list} aria-live="polite">{msgs.map((m, n) => <p key={n} className={`msg ${m.who}`}>{m.text}</p>)}</div>
            <div className="chat-quick">{quick.map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}</div>
            <form className="chat-form" onSubmit={(e) => { e.preventDefault(); ask(val); }}>
              <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about Rafid…" aria-label="Your question" />
              <button type="submit" aria-label="Send">↑</button>
            </form>
            <p className="mono chat-note">Answers only from the facts on this site</p>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
