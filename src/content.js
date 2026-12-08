// ─────────────────────────────────────────────────────────────
//  ALL THE WORDS ON YOUR WEBSITE LIVE IN THIS FILE.
//  To change text: edit the words between the quotes " " and save.
//  Keep the quotes, commas and brackets exactly as they are.
// ─────────────────────────────────────────────────────────────

const base = import.meta.env.BASE_URL; // don't change

const content = {
  person: {
    name: 'Mohammed Rafid P',
    firstName: 'Rafid',
    initials: 'MR',
    location: 'Abu Dhabi, UAE',
    available: 'Open to opportunities',
    portrait: `${base}assets/rafid-portrait.jpeg`,
    cutout: `${base}assets/rafid-cutout-bw-v2.webp`, // black & white photo with no background (hero)
    cutoutColor: `${base}assets/rafid-cutout-color-v2.webp`, // colour version shown where the mouse moves
    photo2: `${base}assets/rafid-warm.jpeg`,
    intro:
      'BBA graduate with 2 years of experience in accounting, sales, purchasing and day-to-day operations in the UAE foodstuff trade — who also designs and builds websites and works with AI every day.',
  },

  roles: ['Accountant', 'Sales & Operations', 'Web Designer', 'AI Learner'],

  stats: [
    { value: '2', label: 'Years in accounting & sales' },
    { value: '11', label: 'Team members supervised' },
    { value: '50+', label: 'Customer interactions a day' },
    { value: '7', label: 'Live websites built' },
  ],

  // Each skill is one "door" on the wall.
  skills: [
    {
      title: 'Accounting & Tally',
      color: '#1e3556', // door colour
      tag: 'Finance',
      text: 'Accounting data entry in Tally, invoice checking, billing, purchase records and daily cash and bank transactions.',
      items: ['Tally Prime', 'Invoicing & billing', 'Cash & bank', 'Purchase records'],
    },
    {
      title: 'Sales, Purchasing & Operations',
      color: '#4b2533', // door colour
      tag: 'Business',
      text: 'B2B sales of foodstuff, frozen and disposable products to supermarkets, hotels, restaurants and groceries — plus purchasing, supplier negotiation and running daily operations.',
      items: ['B2B sales', 'Supplier negotiation', 'Purchase orders', 'Team of 11'],
    },
    {
      title: 'Web Design & Development',
      color: '#2f5d4c', // door colour
      tag: 'Web',
      text: 'Designing and launching real websites — 7 live so far, from a company catalogue and online stores to my own studio, nottica.in, and my smoothie brand Juke — published with GitHub and Vercel.',
      items: ['HTML & CSS', 'JavaScript', 'React', 'GitHub & Vercel'],
    },
    {
      title: 'AI Tools',
      color: '#3a3d63', // door colour
      tag: 'AI',
      text: 'Using AI every day to build websites, write, plan and automate — and exploring how AI can improve accounting and business work.',
      items: ['ChatGPT', 'Claude', 'AI automation', 'Prompting'],
    },
    {
      title: 'Canva & Video Editing',
      color: '#a24d27', // door colour
      tag: 'Creative',
      text: 'Creating invitations, social posts and promo videos with Canva Pro and video templates in Premiere Pro and After Effects.',
      items: ['Canva Pro', 'Premiere Pro', 'After Effects', 'Design templates'],
    },
    {
      title: 'Social Media Marketing',
      color: '#6f7f62', // door colour
      tag: 'Marketing',
      text: 'Growing a brand on Instagram with reels and planning Meta ad campaigns for nottica.in.',
      items: ['Instagram reels', 'Meta ads', 'Content planning', 'Branding'],
    },
    {
      title: 'Microsoft Excel',
      color: '#3f4449', // door colour
      tag: 'Tools',
      text: 'Working knowledge of Excel for records, price comparison and day-to-day reports.',
      items: ['Records', 'Price comparison', 'Reports'],
    },
  ],

  // "My story" timeline — newest last.
  timeline: [
    {
      year: '2022 – 2025',
      title: 'BBA — University of Calicut',
      place: 'IKTM Arts & Science College, Cherukulamba · First Class',
      text: 'Bachelor of Business Administration, plus a Tally certificate.',
    },
    {
      year: '2025 – Present',
      title: 'Accountant · Purchaser · Sales',
      place: 'Zatoon Gharbia Foodstuff LLC SPC, Abu Dhabi',
      text: 'I handle accounts, sales and purchasing and manage day-to-day operations — selling to supermarkets, hotels and restaurants, negotiating with suppliers, keeping records in Tally and supervising 11 staff.',
    },
    {
      year: '2026',
      title: 'Built the company website',
      place: 'Zatoon Gharbia Foodstuff Trading',
      text: 'Designed and launched a product catalogue website with search, categories and WhatsApp enquiries.',
    },
    {
      year: '2026 – Present',
      title: 'Founder — nottica.in',
      place: 'Web design studio & digital invitations',
      text: 'Started my own studio building premium websites and digital invitations for customers, starting in Kerala.',
    },
    {
      year: 'Next',
      title: 'AI × Business',
      place: 'Always learning',
      text: 'Combining accounting, business and AI to build useful tools and automations.',
    },
  ],

  // Projects — add new ones by copying a { ... } block.
  projects: [
    {
      name: 'NOTTICA',
      role: 'Founder · Designer · Builder',
      text: 'My web design studio and digital invitation platform — animated wedding and event e-invites shared as one WhatsApp link, in English and Malayalam, plus portfolio, store and company websites.',
      tags: ['My business', 'Invitations', 'Supabase', 'Vercel'],
      live: 'https://nottica.in',
      image: `${base}assets/projects/nottica.webp`,
      accent: 'maroon',
    },
    {
      name: 'Juke — Smoothies & Shakes',
      role: 'My brand · Designed & built',
      text: 'Website for my own smoothie brand: a full-screen product carousel where each flavour — Berry, Kiwi, Banana, Strawberry — changes the whole page colour, with floating fruit.',
      tags: ['My brand', 'React', 'Vite', 'Vercel'],
      live: 'https://juke-smoothie.vercel.app/',
      image: `${base}assets/projects/juke.webp`,
      accent: 'gold',
    },
    {
      name: 'Zatoon Gharbia',
      role: 'Company website · Designed & built',
      text: 'Website for Zatoon Gharbia Foodstuff Trading, Abu Dhabi — product catalogue with search and filters, industries served and WhatsApp enquiries.',
      tags: ['Company site', 'Catalogue', 'GitHub Pages'],
      live: 'https://rafid-pvr.github.io/zatoon-gharbia-website/',
      image: `${base}assets/projects/zatoon.webp`,
      accent: 'olive',
    },
    {
      name: 'Aero Drift',
      role: 'E-commerce concept',
      text: 'Sneaker store where the whole page recolours to match each of 12 colourways as you scroll or swipe — with a game-controller style interface, size guide, wishlist and bag.',
      tags: ['Online store', 'Interactive', 'GitHub Pages'],
      live: 'https://rafid-pvr.github.io/aero-drift/',
      image: `${base}assets/projects/aero-drift.webp`,
      accent: 'ember',
    },
    {
      name: 'Kimi Antonelli — GRID01',
      role: 'Sports fan concept',
      text: 'Motorsport-style site for the F1 rookie — driver profile, season stats, a next-race countdown, journal and store in a racing-systems look.',
      tags: ['Sports', 'Motion', 'GitHub Pages'],
      live: 'https://rafid-pvr.github.io/kimi-antonelli/',
      image: `${base}assets/projects/kimi-antonelli.webp`,
      accent: 'ghost',
    },
    {
      name: 'Vanguard',
      role: 'Agency concept',
      text: 'Bold website for a creative digital agency — big type, a scrolling services ticker, stats and project showcase. “Design. Disrupt. Conquer.”',
      tags: ['Agency', 'Bold design', 'Vercel'],
      live: 'https://vanguard-ivory-five.vercel.app/',
      image: `${base}assets/projects/vanguard.webp`,
      accent: 'red',
    },
    {
      name: 'Kolibrie Studio',
      role: 'Studio concept',
      text: 'Playful website for a video studio that makes reels, brand films and motion loops — showreel, latest drops and a “meet the flock” team section.',
      tags: ['Creative studio', 'Video', 'Vercel'],
      live: 'https://kolibrie-studio-tau.vercel.app/',
      image: `${base}assets/projects/kolibrie.webp`,
      accent: 'gold',
    },
    {
      name: 'More coming soon',
      role: 'In progress',
      text: 'New projects are on the way. Check back soon.',
      tags: ['Soon'],
      live: '',
      accent: 'ghost',
    },
  ],

  contact: {
    email: 'Rafid.pvr@gmail.com',
    whatsapp: '971566390270',
    whatsappLabel: '+971 56 639 0270',
    instagram: 'https://www.instagram.com/mohd_rafid__.zh',
    instagramLabel: '@mohd_rafid__.zh',
    linkedin: 'https://www.linkedin.com/in/mohammed-rafid-a04288435',
    github: 'https://github.com/rafid-pvr',
    resume: `${base}assets/Mohammed_Rafid_ATS_Resume_Final.pdf`,
    topics: ['A job opportunity', 'A website', 'Accounting work', 'Just saying hi'],
  },

  languages: 'Malayalam · English · Hindi · Arabic (basic)',
};

export default content;
