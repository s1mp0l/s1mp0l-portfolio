# Deploy — Vercel, portfolio.s1mp0l.net

1. vercel.com/new → import `s1mp0l/s1mp0l-portfolio`. Vite is detected automatically
   (build `npm run build`, output `dist`), nothing to configure. Every push to `main` deploys to production,
   every PR gets a preview URL.
2. Project → Settings → Domains → add `portfolio.s1mp0l.net`.
3. Cloudflare → DNS for `s1mp0l.net` → add record:
   `CNAME  portfolio  →  cname.vercel-dns.com`, **Proxy status: DNS only** (grey cloud).
   Vercel issues the HTTPS certificate itself; with the orange cloud certificate issuance/renewal can break.
   If Vercel shows a different CNAME target in the Domains page, use that one.

`dumbot.s1mp0l.net` and its tunnel are not affected.
