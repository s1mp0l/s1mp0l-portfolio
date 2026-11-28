# Deploy — Cloudflare Workers (static assets), portfolio.s1mp0l.net

The site is pure static files. `wrangler.jsonc` tells Cloudflare to serve `./dist` as static assets
(no Worker code). `public/_headers` sets long-lived caching for hashed files in `dist/assets`.

1. Cloudflare dashboard → Workers & Pages → Create → **Continue with GitHub** (not the legacy Pages flow)
   → pick `s1mp0l/s1mp0l-portfolio`.
2. Build settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy` (default)
   - Project name must match `name` in `wrangler.jsonc`: `s1mp0l-portfolio`
3. Create and deploy → the site is on `s1mp0l-portfolio.<account>.workers.dev`.
   Every push to `main` deploys; other branches/PRs get preview builds.
4. Worker → Settings → **Domains & Routes** → Add → Custom domain → `portfolio.s1mp0l.net`.
   Cloudflare creates the DNS record and certificate itself.

`dumbot.s1mp0l.net` and its tunnel are not affected.
