# Deploy — Cloudflare Pages, portfolio.s1mp0l.net

The domain `s1mp0l.net` is already on Cloudflare, so Pages attaches the subdomain with no manual DNS.

1. Cloudflare dashboard → **Workers & Pages** → Create → **Pages** tab → *Import an existing Git repository*
   → connect GitHub → `s1mp0l/s1mp0l-portfolio`.
2. Build settings:
   - Framework preset: **React (Vite)** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version comes from `.nvmrc` (22); if the build uses an older Node, add env var `NODE_VERSION=22`.
3. Save and Deploy. The site gets `<project>.pages.dev`. Every push to `main` deploys to production,
   every PR/branch gets its own preview URL.
4. Project → **Custom domains** → Set up a custom domain → `portfolio.s1mp0l.net` → Activate.
   Cloudflare creates the DNS record and the certificate itself.

`public/_headers` sets long-lived caching for hashed assets in `dist/assets`.
`dumbot.s1mp0l.net` and its tunnel are not affected.
