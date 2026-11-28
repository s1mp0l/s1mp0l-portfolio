# Deploy

## Option A — own server (Hetzner) + own domain

The site is built into a small Caddy image (`Dockerfile`). Caddy serves the static build and
gets/renews a Let's Encrypt certificate for your domain automatically.
On every push to `main` GitHub Actions builds `ghcr.io/s1mp0l/s1mp0l-portfolio` and, once
configured, deploys it to the server over SSH (`.github/workflows/deploy.yml`).

### 1. DNS
At your registrar: `A` record `example.com -> <server IPv4>` (and `AAAA` for IPv6 if you have it),
optionally `www` the same way.

### 2. Server (once)
```bash
# Docker + compose plugin (Ubuntu/Debian)
curl -fsSL https://get.docker.com | sh
# deploy user with docker access
sudo adduser --disabled-password --gecos "" deploy
sudo usermod -aG docker deploy
sudo mkdir -p /opt/portfolio && sudo chown deploy: /opt/portfolio
# SSH key for GitHub Actions (put the public key into the deploy user's authorized_keys)
ssh-keygen -t ed25519 -f portfolio_deploy -N ""
sudo -u deploy mkdir -p /home/deploy/.ssh
cat portfolio_deploy.pub | sudo -u deploy tee -a /home/deploy/.ssh/authorized_keys
```
Ports 80 and 443 (TCP + UDP 443 for HTTP/3) must be open in the firewall / Hetzner Cloud Firewall.

### 3. GitHub repo settings → Secrets and variables → Actions
- Secret `DEPLOY_SSH_KEY` — contents of the private key `portfolio_deploy`
- Variable `DEPLOY_HOST` — server IP or hostname
- Variable `DEPLOY_USER` — `deploy`
- Variable `DEPLOY_DOMAIN` — e.g. `example.com, www.example.com`

Then push to `main` or run the workflow manually (Actions → Build & deploy → Run workflow).

### Already have nginx/Traefik/Caddy on 80/443?
Run the container on a local port without TLS and proxy to it:
leave `DEPLOY_DOMAIN` empty and set `HTTP_PORT=8080` (e.g. in `/opt/portfolio/.env`),
remove the 443 lines from `docker-compose.yml`, and point your proxy at `127.0.0.1:8080`.

### Manual run / local check
```bash
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio   # http://localhost:8080
```

## Option B — Vercel
Import the repo at vercel.com/new — Vite is detected automatically (build `npm run build`, output `dist`).
Then Project → Settings → Domains → add your domain and create the DNS records Vercel shows.
