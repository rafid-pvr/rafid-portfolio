# Rafid Portfolio v2 — React redesign

## Intent
Mohammed Rafid P wants a new version of his personal portfolio (live at
rafid-pvr.github.io/rafid-portfolio) rebuilt in React with motion and 3D
effects, in the spirit of therishithakor.com (dark, enter gate, "one door per
skill" wall, story timeline, hire-me flow). It must present him as an
accountant and business operations professional who also designs and builds
websites (founder of nottica.in) and works with AI and creative tools. Audience:
employers and potential clients.

## Goals
- Same address on GitHub Pages; he keeps publishing by pushing with GitHub Desktop.
- All his text lives in one file (`src/content.js`) so he can edit words without touching code.
- Carry over all current content, photos, contact links and the AI chat assistant.
- Add: new skills, NOTTICA and Zatoon Gharbia projects, real experience entry, education, working résumé download.

## Non-goals
- No backend, no real AI API (chat assistant stays fact-bounded, frontend only).
- No custom domain now.

## Anti-goals
- Heavy 3D that makes the site slow or broken on phones. Must stay fast and readable on mobile, and respect "reduce motion".
- Copying therishithakor.com's design, text or assets. We borrow ideas only.

## Approaches
- **A. React (Vite) + auto build to GitHub Pages via GitHub Actions — chosen by Rafid.** Real 3D/motion, same address, push-to-publish. Trade-off: not hand-editable HTML; mitigated by `content.js`.
- B. Keep plain HTML, add motion libraries by CDN. Simplest, but not React and weaker 3D. Rejected.

## Decided content
- **Experience:** Zatoon Gharbia Foodstuff LLC SPC, Abu Dhabi — accounts, sales, purchasing, day-to-day operations. ~2 years in accounting and sales overall.
- **Education:** BBA, University of Calicut.
- **Projects:** NOTTICA (founder, nottica.in, live link); Zatoon Gharbia company website (designed and built, live link rafid-pvr.github.io/zatoon-gharbia-website); "More coming soon" card.
- **Skills (doors):** Accounting & Tally; Sales, Purchasing & Operations; Web Design & Development; AI Tools (ChatGPT, Claude); Creative — Canva Pro & video editing (Premiere Pro, After Effects); Social Media Marketing (Instagram, Meta ads); Microsoft Excel.
- Photos: current 4 in `assets/`. Résumé: existing PDF, download button wired.
- Contacts: current email, WhatsApp, Instagram, LinkedIn, GitHub.

## Design (Claude's calls)
- Look: dark charcoal background, cream text, the current site's deep green as accent with a warm gold highlight; keep Playfair Display + DM Sans + DM Mono.
- Sections: enter gate with loading counter → hero with name, roles, portrait and a soft 3D shape that follows the mouse → horizontal "door wall" of skills (scroll/swipe; door opens to show detail) → story timeline (BBA → Zatoon Gharbia → NOTTICA → AI & next) → projects with "Visit live site" → résumé → contact with a "Hire me / Contact" box that opens a pre-filled email or WhatsApp → footer with live UAE time and availability.
- Keep "Ask Rafid's AI" chat, updated with the new facts.
- Stack: Vite, React, Three.js via @react-three/fiber + drei, Framer Motion. Vite `base: '/rafid-portfolio/'`. GitHub Actions workflow builds and deploys to Pages.
- Old site is replaced in the repo; it stays recoverable from git history.

## Left to the builder
Exact animations, 3D shape, spacing and copy polish; mobile fallbacks.

## One setup step for Rafid
In the repo's GitHub Settings → Pages, set Source to "GitHub Actions" (one time).
