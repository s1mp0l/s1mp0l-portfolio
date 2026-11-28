#!/usr/bin/env sh
# Runs on the server (forced SSH command or by hand) from the repo root:
#   cd /opt/s1mp0l-portfolio && git pull --ff-only && deploy/deploy.sh
set -eu
cd "$(dirname "$0")/.."
docker compose -f deploy/docker-compose.yml up -d --build --remove-orphans
docker image prune -f >/dev/null
echo "portfolio deployed: $(git rev-parse --short HEAD)"
