# Deploy (Hetzner + Cloudflare Tunnel) — portfolio.s1mp0l.net

```
push to main ─► CI (lint + build) ─► deploy job ─► ssh (forced command) ─► git pull + deploy/deploy.sh
browser ─► Cloudflare (TLS) ─► Tunnel ─► cloudflared ─► http://localhost:8080 (Caddy container, static site)
```

Same scheme as dumbot: the server keeps a clone of this repo, the SSH key used by GitHub Actions is
restricted to one forced command, and the image is built on the server (no registry needed).
The container listens on `127.0.0.1:8080` only; HTTPS is handled by the existing Cloudflare Tunnel.

## What the workflow does (`.github/workflows/deploy.yml`)
- **Auto deploy**: on push to `main`, after the `ci` job (oxlint + build) is green.
- **Manual**: Actions → deploy → Run workflow.
- **Queue**: deploys run one at a time, a new one waits for the previous.
- **Environment `production`**: add Required reviewers there to approve each deploy manually.
- If `DEPLOY_HOST` is not configured the deploy job is skipped with a warning.

## 1. Server (once)
```bash
sudo git clone https://github.com/s1mp0l/s1mp0l-portfolio.git /opt/s1mp0l-portfolio   # public repo, pull needs no key
sudo chown -R <deploy-user>: /opt/s1mp0l-portfolio
cd /opt/s1mp0l-portfolio && deploy/deploy.sh      # first run, then: curl -I localhost:8080
```
The deploy user must be in the `docker` group. Port taken? Put `HTTP_PORT=8081` into `deploy/.env`.

## 2. SSH key (a separate one, NOT the dumbot key)
The dumbot key is bound to `command="... dumbot ... deploy.sh"`, so with it sshd would always run the
dumbot deploy. Use a second key with its own forced command:
```bash
ssh-keygen -t ed25519 -N '' -C portfolio-deploy -f portfolio-deploy
```
Append to `~/.ssh/authorized_keys` of the deploy user (one line):
```
restrict,command="cd /opt/s1mp0l-portfolio && git pull --ff-only && deploy/deploy.sh" ssh-ed25519 AAAA… portfolio-deploy
```
Even if the private key leaks, it can only trigger this deploy.

GitHub → this repo → Settings → Environments → `production` → secrets:
- `DEPLOY_SSH_KEY` — contents of the private file `portfolio-deploy`
- `DEPLOY_HOST`, `DEPLOY_USER`, and `DEPLOY_PORT` if not 22 — same values as in dumbot
- `DEPLOY_KNOWN_HOSTS` — same value as in dumbot (`ssh-keyscan -p <port> <host>` from a trusted machine)
- only if SSH goes through Cloudflare Access: `CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET` (service token);
  the workflow then installs cloudflared and connects via `cloudflared access ssh`

Delete the local private key afterwards.

## 3. Cloudflare Tunnel — public hostname portfolio.s1mp0l.net
**Dashboard-managed tunnel**: Zero Trust → Networks → Tunnels → your tunnel → Public Hostname → Add:
subdomain `portfolio`, domain `s1mp0l.net`, service `HTTP`, URL `localhost:8080`. DNS is created automatically.

**Local `config.yml`**: add above the catch-all and restart cloudflared:
```yaml
  - hostname: portfolio.s1mp0l.net
    service: http://localhost:8080
```
then `cloudflared tunnel route dns <tunnel> portfolio.s1mp0l.net`.

**cloudflared in Docker (not host network)?** `localhost` is the cloudflared container itself. Use
`http://portfolio:80` and `docker network connect <cloudflared-network> portfolio`, or
`http://host.docker.internal:8080` with `extra_hosts: ["host.docker.internal:host-gateway"]` on cloudflared.

## Local check
```bash
docker build -t portfolio . && docker run --rm -p 8080:80 portfolio   # http://localhost:8080
```
