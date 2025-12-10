# Personal Brand Site (React + Vite)

A clean, responsive personal brand website inspired by garyvaynerchuk.com. Built with React, Vite, and TypeScript.

## Getting started

1. Install dependencies

   npm install

2. Start the dev server

   npm run dev

3. Build for production

   npm run build

   npm run preview

4. Initialize git and create a feature branch

   git init
   git add .
   git commit -m "feat: scaffold personal brand site (React + Vite + TS)"
   git branch -M main
   git checkout -b feature/personal-brand-site

5. Push to GitHub

   git remote add origin https://github.com/your-org/your-repo.git
   git push -u origin main
   git push -u origin feature/personal-brand-site


## Customize
- Update branding in `src/components/Header.tsx` and `src/components/Footer.tsx`.
- Replace placeholder text and sections across pages in `src/pages/*`.
- Update colors and spacing in `src/styles.css`.
- Swap media embeds on the Home page.
- Replace Formspree endpoints in Contact and Newsletter pages.
- Update social links in `src/components/Footer.tsx`.
- Update SEO defaults in `src/components/SEO.tsx`.
- Optional: Add analytics (Plausible or GA) and set environment vars in Vercel.


## Configuration

Create a .env file (see .env.example):

VITE_SITE_URL=https://junecancun.com
VITE_FORMSPREE_CONTACT=https://formspree.io/f/your-contact-id
VITE_FORMSPREE_NEWSLETTER=https://formspree.io/f/your-newsletter-id

In Vercel, set VITE_SITE_URL per environment:
- Preview: https://preview.junecancun.com
- Production: https://junecancun.com
- Optional Staging: https://staging.junecancun.com (if you add a staging branch/domain)

## Deployment (Vercel)

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing: handled via `vercel.json` fallback

Steps:
1. Push to GitHub (main + feature branch)
2. Create a new project in Vercel, select the repo
3. Use the defaults above and deploy

## Notes
- Routing via `react-router-dom`.
- Minimal CSS with a small design system for easy tweaking.
- No backend needed; integrate a CMS or API later if desired.
