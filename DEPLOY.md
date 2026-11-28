# Deploy (Hetzner + Cloudflare Tunnel)

```
push to main ─► GitHub Actions ─► ghcr.io/s1mp0l/s1mp0l-portfolio ─► SSH to server ─► docker compose up
browser ─► Cloudflare (TLS) ─► Tunnel ─► cloudflared on server ─► http://localhost:8080 (Caddy, static site)
```

The site is a small Caddy image (`Dockerfile`) serving the static Vite build on plain HTTP.
It listens on `127.0.0.1:8080` only; HTTPS and the domain are handled by the existing Cloudflare Tunnel
(the same one that serves `dumbot.s1mp0l.net`). No ports need to be opened.

## 1. Server (once)
Docker is already there. Create a deploy user and a key for GitHub Actions:
```bash
sudo adduser --disabled-password --gecos "" deploy
sudo usermod -aG docker deploy
sudo mkdir -p /opt/portfolio && sudo chown deploy: /opt/portfolio
ssh-keygen -t ed25519 -f portfolio_deploy -N "" -C portfolio-deploy
sudo -u deploy mkdir -p /home/deploy/.ssh
cat portfolio_deploy.pub | sudo -u deploy tee -a /home/deploy/.ssh/authorized_keys
```

## 2. GitHub → repo Settings → Secrets and variables → Actions
- Secret `DEPLOY_SSH_KEY` — contents of the private key `portfolio_deploy`
- Variable `DEPLOY_HOST` — server IP
- Variable `DEPLOY_USER` — `deploy`

Push to `main` (or Actions → Build & deploy → Run workflow). Check on the server: `curl -I localhost:8080`.

## 3. Cloudflare Tunnel — add public hostnames
**Tunnel managed in the dashboard** (Zero Trust → Networks → Tunnels → your tunnel → Public Hostname → Add):
- `s1mp0l.net` → Service `HTTP`, URL `localhost:8080`
- `www.s1mp0l.net` → same (or a Redirect Rule `www` → apex)

DNS records are created automatically. If `s1mp0l.net` already has an A/CNAME record, delete it first.

**Tunnel managed by a local `config.yml`** — add the rules above the catch-all and restart cloudflared:
```yaml
ingress:
  - hostname: dumbot.s1mp0l.net
    service: ...            # existing
  - hostname: s1mp0l.net
    service: http://localhost:8080
  - hostname: www.s1mp0l.net
    service: http://localhost:8080
  - service: http_status:404
```
then `cloudflared tunnel route dns <tunnel> s1mp0l.net` (and `www.s1mp0l.net`).

**cloudflared runs in Docker (not host network)?** `localhost` there is the cloudflared container itself.
Either use `http://portfolio:80` and put both containers on one docker network
(`docker network connect <cloudflared-network> portfolio`), or `http://host.docker.internal:8080`
with `extra_hosts: ["host.docker.internal:host-gateway"]` on cloudflared.

## Local check
```bash
docker build -t portfolio . && docker run --rm -p 8080:80 portfolio   # http://localhost:8080
```

## Alternative — Vercel
Import the repo at vercel.com/new (Vite is auto-detected), then add `s1mp0l.net` in Project → Settings → Domains.
