#!/usr/bin/env bash
# Run on your Mac:  bash deploy.sh [ssh-host] [remote-dir]
set -euo pipefail
HOST="${1:-connect-vps}"
RDIR="${2:-pawan-portfolio}"
cd "$(dirname "$0")"
exec > >(tee deploy.log) 2>&1
echo "== $(date) deploying to ${HOST}:~/${RDIR}"

echo "== preflight"
if command -v php >/dev/null 2>&1; then
  for f in server/theme/pawan-portfolio/*.php; do php -l "$f" >/dev/null; done
fi
if command -v node >/dev/null 2>&1; then
  for f in server/theme/pawan-portfolio/assets/dc-runtime.js server/theme/pawan-portfolio/assets/portfolio.js; do node --check "$f"; done
fi
ssh -o BatchMode=yes -o ConnectTimeout=15 "$HOST" 'echo "connected: $(hostname) ($(uname -sr))"'

echo "== upload"
ssh "$HOST" "mkdir -p ~/${RDIR}/.stage && rm -rf ~/${RDIR}/.stage/*"
COPYFILE_DISABLE=1 tar --exclude='.DS_Store' --exclude='.env' -C server -czf - . | ssh "$HOST" "tar -C ~/${RDIR}/.stage -xzf - && mv ~/${RDIR}/.stage/docker-compose.yml ~/${RDIR}/.stage/setup.sh ~/${RDIR}/ && chmod +x ~/${RDIR}/setup.sh && rm -rf ~/${RDIR}/theme.old && { [ ! -d ~/${RDIR}/theme ] || mv ~/${RDIR}/theme ~/${RDIR}/theme.old; } && mv ~/${RDIR}/.stage/theme ~/${RDIR}/theme && rm -rf ~/${RDIR}/.stage ~/${RDIR}/theme.old"

echo "== setup"
ssh "$HOST" "bash ~/${RDIR}/setup.sh"
echo "== DONE"
