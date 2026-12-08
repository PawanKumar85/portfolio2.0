#!/usr/bin/env bash
# Runs ON the VPS. Idempotent: safe to re-run for updates.
set -euo pipefail
cd "$(dirname "$0")"
PORT=4050

# --- docker access (plain, or via passwordless sudo) ---
if ! command -v docker >/dev/null 2>&1; then echo "ERROR: docker is not installed on this server"; exit 2; fi
SUDO=""
if ! docker info >/dev/null 2>&1; then
  if sudo -n docker info >/dev/null 2>&1; then SUDO="sudo -n"; else echo "ERROR: this user cannot run docker (not in docker group, no passwordless sudo)"; exit 2; fi
fi
if $SUDO docker compose version >/dev/null 2>&1; then DC="$SUDO docker compose"
elif command -v docker-compose >/dev/null 2>&1; then DC="$SUDO docker-compose"
else echo "ERROR: docker compose plugin not found"; exit 2; fi
echo "docker: $($SUDO docker --version)"; echo "compose: $($DC version --short 2>/dev/null || $DC version)"

# --- secrets (generated once, kept on the server only) ---
if [ ! -f .env ]; then
  gen() { LC_ALL=C tr -dc 'A-Za-z0-9' </dev/urandom | head -c "$1"; }
  IP=$(curl -fsS4 --max-time 6 https://api.ipify.org 2>/dev/null || hostname -I | awk '{print $1}')
  umask 077
  cat > .env <<EOF
SITE_URL=http://${IP}:${PORT}
DB_NAME=wordpress
DB_USER=wp
DB_PASSWORD=$(gen 24)
DB_ROOT_PASSWORD=$(gen 32)
WP_ADMIN_USER=pawan
WP_ADMIN_PASSWORD=$(gen 20)
WP_ADMIN_EMAIL=pawankr.workplace@gmail.com
EOF
  echo "created .env (secrets)"
fi
set -a; . ./.env; set +a

# --- port check (only when our stack is not already the one using it) ---
if ! $DC ps --services --filter status=running 2>/dev/null | grep -qx wordpress; then
  if (ss -ltnH 2>/dev/null || netstat -ltn 2>/dev/null) | awk '{print $4}' | grep -qE "[:.]${PORT}\$"; then
    echo "ERROR: port ${PORT} is already in use by another process:"; (ss -ltnp 2>/dev/null | grep ":${PORT} " || true); exit 3
  fi
fi

# --- start ---
$DC pull -q db wordpress wpcli
$DC up -d db wordpress

wp() { $DC run --rm -T wpcli wp "$@"; }
echo "waiting for WordPress files..."
for i in $(seq 1 60); do
  if wp config path >/dev/null 2>&1; then break; fi
  sleep 3
  [ "$i" = 60 ] && { echo "ERROR: wp-config.php never appeared"; $DC logs --tail 50 wordpress; exit 4; }
done

if ! wp core is-installed >/dev/null 2>&1; then
  echo "installing WordPress..."
  wp core install --url="$SITE_URL" --title="Pawan Kumar — Software Engineer" \
    --admin_user="$WP_ADMIN_USER" --admin_password="$WP_ADMIN_PASSWORD" \
    --admin_email="$WP_ADMIN_EMAIL" --skip-email
fi
wp option update home "$SITE_URL" >/dev/null
wp option update siteurl "$SITE_URL" >/dev/null
wp option update blogdescription "AI Systems / Streaming / Infrastructure" >/dev/null
wp option update show_on_front posts >/dev/null
wp rewrite structure '/%postname%/' --hard >/dev/null 2>&1 || true
wp theme activate pawan-portfolio

# --- firewall hint ---
if command -v ufw >/dev/null 2>&1 && sudo -n ufw status 2>/dev/null | grep -q "Status: active"; then
  sudo -n ufw allow ${PORT}/tcp >/dev/null && echo "ufw: opened ${PORT}/tcp"
fi

# --- check ---
sleep 2
CODE=$(curl -s -o /tmp/pp_check.html -w '%{http_code}' "http://127.0.0.1:${PORT}/" || true)
if [ "$CODE" = "200" ] && grep -q 'id="dc-tpl"' /tmp/pp_check.html; then
  echo "OK: portfolio is live at ${SITE_URL}"
else
  echo "WARN: local check returned HTTP ${CODE}"; $DC logs --tail 30 wordpress
fi
echo "WP admin: ${SITE_URL}/wp-admin  user: ${WP_ADMIN_USER}  (password in $(pwd)/.env)"
$DC ps
