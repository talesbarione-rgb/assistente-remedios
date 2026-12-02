#!/usr/bin/env bash
# Publica no VPS: envia o código, gera as páginas com a marca e sobe os containers.
# Uso: VPS=root@IP ./scripts/deploy.sh
# O VPS precisa ter Docker e um /opt/assistente/.env (modelo em .env.example).
set -euo pipefail

: "${VPS:?defina VPS=usuario@ip}"
DEST=/opt/assistente
cd "$(dirname "$0")/.."

rsync -az --delete \
  --exclude .git --exclude node_modules --exclude dist --exclude .env \
  --exclude pb_data --exclude .superpowers --exclude site_build \
  ./ "$VPS:$DEST/"

ssh "$VPS" bash -s <<'REMOTE'
set -euo pipefail
cd /opt/assistente
set -a; . ./.env; set +a
: "${DOMINIO:?}"; : "${MARCA:?}"; : "${CONTATO:?}"; : "${PB_PANEL_USER:?}"; : "${PB_PANEL_HASH:?}"

# Páginas com a marca, geradas dentro da mesma pasta montada pelo Caddy.
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD:/w" -w /w -e MARCA -e CONTATO node:22-alpine node scripts/build-site.mjs
export SITE_DIR=../site_build

docker compose -f deploy/docker-compose.yml --profile prod up -d --build

# Superusuário do serviço (idempotente).
docker compose -f deploy/docker-compose.yml exec -T pocketbase \
  /pb/pocketbase superuser upsert "$PB_SERVICE_EMAIL" "$PB_SERVICE_PASSWORD" --dir=/pb/pb_data >/dev/null

# Caddy relê o Caddyfile mesmo quando o container não foi recriado.
docker compose -f deploy/docker-compose.yml exec -T caddy caddy reload --config /etc/caddy/Caddyfile

sleep 3
curl -fsS http://127.0.0.1:8090/api/health >/dev/null && echo "PocketBase ok"
curl -fsSI "https://$DOMINIO" | head -1
REMOTE
