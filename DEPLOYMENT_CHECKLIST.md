Deployment checklist for Vercel

1) Project import
- Import GitHub repo
- Framework: Vite, Build: npm run build, Output: dist, Production branch: main

2) Environment variables
- Preview: VITE_SITE_URL=https://preview.junecancun.com
- Production: VITE_SITE_URL=https://junecancun.com
- Optional staging: set VITE_SITE_URL accordingly
- Optional: VITE_FORMSPREE_CONTACT, VITE_FORMSPREE_NEWSLETTER (per env)

3) Domains
- Add junecancun.com (Production). DNS: A -> 76.76.21.21
- Add preview.junecancun.com (Preview). DNS: CNAME -> cname.vercel-dns.com
- Optional: staging.junecancun.com (Preview). DNS: CNAME -> cname.vercel-dns.com

4) Assign environments
- In Project → Settings → Domains: set junecancun.com → Production
- Set preview.junecancun.com → Preview
- Optional: staging.junecancun.com → Preview with Branch Alias = staging

5) Validate
- Open the preview domain and verify canonical meta is https://preview.junecancun.com
- SPA routes work: /about, /blog/:slug, etc.
- Consent banner loads Plausible only on Allow
- OG default image appears on pages without a custom OG image
