# Sai Prasad — Software Engineer Portfolio

A modern, feature-rich portfolio built with **React + TypeScript + Vite**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## 📁 Folder Structure

```
src/
├── components/
│   ├── sections/        # Page sections (Hero, About, Skills, Projects, etc.)
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Playground.tsx
│   │   └── Contact.tsx
│   └── ui/              # Shared UI components
│       ├── Navbar.tsx
│       ├── CommandPalette.tsx
│       ├── ThemeCustomizer.tsx
│       ├── CustomCursor.tsx
│       ├── AIChatbot.tsx
│       ├── Footer.tsx
│       └── Skeleton.tsx
├── hooks/
│   └── index.ts         # useTheme, useCursor, useScrollReveal, etc.
├── data/
│   └── portfolio.ts     # All your content (edit this!)
├── styles/
│   └── globals.css      # Design system + CSS variables
├── App.tsx
└── main.tsx
```

## ✨ Features

| Feature | Status |
|---|---|
| Dark / Light theme toggle | ✅ |
| Theme color customizer (6 accents) | ✅ |
| Animated hero with particle canvas | ✅ |
| Typing animation | ✅ |
| Scroll-reveal animations | ✅ |
| Command Palette (⌘K / Ctrl+K) | ✅ |
| Custom cursor with ring follow | ✅ |
| Skill bars with animated fill | ✅ |
| Project cards with modal detail | ✅ |
| Experience timeline | ✅ |
| Developer Playground (Todo/Calc/Notes) | ✅ |
| AI Chatbot (Google Gemini) | ✅ |
| Contact form (UI ready) | ✅ |
| Lazy-loaded sections | ✅ |
| Loading skeletons | ✅ |
| Responsive (mobile/tablet/desktop) | ✅ |
| Glassmorphism cards | ✅ |

## 🎨 Customization

### Update your content
Edit **`src/data/portfolio.ts`** — all personal info, skills, projects, and experience live here.

### Change accent color
Click the **palette icon** on the right edge of the page to pick from 6 accent colors live.

### Enable real email (Contact form)
Install EmailJS:
```bash
npm install @emailjs/browser
```
Then in `src/components/sections/Contact.tsx`, replace the `setTimeout` mock with:
```ts
import emailjs from '@emailjs/browser';
await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY');
```

### AI Chatbot
The chatbot uses **Google Gemini** (`generateContent`) through a Vite dev proxy so your key stays off the client. Add **`GEMINI_API_KEY`** to `.env` next to `vite.config.ts` ([Google AI Studio API key](https://aistudio.google.com/apikey)), then restart `npm run dev`. For production, set **`VITE_CHAT_API_BASE`** to a backend that proxies to Gemini (do not point it at `generativelanguage.googleapis.com` from the browser).

## 🔧 Build for Production

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, or any static host
```

## 🌐 Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

---

Built with ❤️ using React, TypeScript, and Vite.
