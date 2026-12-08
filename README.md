# Pawan Kumar portfolio — WordPress on Docker (port 4050)

Deploy / update (from this folder on your Mac):

    bash deploy.sh                # uses ssh host "connect-vps", remote dir ~/pawan-portfolio

On the server (~/pawan-portfolio):
- `docker compose ps` / `docker compose logs -f wordpress`
- `.env` holds generated DB + WP admin passwords (created once, never overwritten)
- WP-CLI: `docker compose run --rm wpcli wp <command>`
- Theme source: server/theme/pawan-portfolio (mounted read-only into WordPress)
