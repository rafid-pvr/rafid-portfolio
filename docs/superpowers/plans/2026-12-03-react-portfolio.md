# Rafid Portfolio v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Replace the static portfolio with a React + Vite site (3D, motion) deployed to GitHub Pages at /rafid-portfolio/.
**Architecture:** Single-page React app; all copy in `src/content.js`; one component per section; GitHub Actions builds `dist/` and deploys to Pages.
**Tech Stack:** Vite, React 18, three + @react-three/fiber + @react-three/drei, framer-motion, vitest + @testing-library/react.
**Spec:** docs/superpowers/specs/2026-12-03-react-portfolio-design.md

## Global Constraints
- Vite `base: '/rafid-portfolio/'`; asset URLs via `import.meta.env.BASE_URL`.
- All visible copy comes from `src/content.js`.
- Respect `prefers-reduced-motion`; 3D canvas disabled on narrow/low-power screens (width < 768).
- Fonts: Playfair Display, DM Sans, DM Mono. Palette: charcoal #141513, cream #F3EEE3, green #2F5D4C, gold #C9A45C.

## Review Focus
- Deep link / reload on Pages: assets must resolve under /rafid-portfolio/ (build output check).
- Reduced-motion users: enter gate skippable, no auto 3D.
- Mobile: door wall swipeable, no horizontal page overflow.
- Résumé link points to the real PDF and downloads.
- Chat assistant answers about education, Zatoon, NOTTICA with new facts.

---

### Task 1: Scaffold + content + deploy workflow
**Files:** Create `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/content.js`, `src/styles.css`, `public/assets/*` (moved), `.github/workflows/deploy.yml`, `src/content.test.js`. Remove old `script.js`, `styles.css`.
**Produces:** `content` default export with keys `person, roles, skills[], timeline[], projects[], contact, chat`.
- [ ] Test: every project with `live` has an `https` URL; `skills.length === 7`; `contact.resume` ends with `.pdf`.
- [ ] Build passes; `dist/index.html` references `/rafid-portfolio/`.
- [ ] Commit.

### Task 2: Sections
**Files:** `src/components/{EnterGate,Hero,Scene3D,DoorWall,Story,Projects,Resume,Contact,Footer,Nav,Chat}.jsx`
- [ ] Test (`src/App.test.jsx`): after entering, renders "Zatoon Gharbia", "University of Calicut", "nottica.in", a resume link to the PDF.
- [ ] Implement; Scene3D lazy-loaded and skipped on reduced motion / mobile.
- [ ] Tests + build pass; visual check with Playwright screenshot desktop + mobile.
- [ ] Commit and push.
