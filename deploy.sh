#!/usr/bin/env bash
# Build the site for one host and upload it to the web server.
#   bash deploy.sh beta        -> https://beta.neopbx.org   (/var/www/beta.neopbx.org)
#   bash deploy.sh production  -> https://neopbx.org        (/var/www/neopbx.org)
# The upload goes to a new folder next to the live one and is swapped in, so a
# visitor never sees half a site. The previous version stays as <folder>.old.
# The web server to upload to (ssh host) comes from DEPLOY_SSH_HOST or the
# untracked file .deploy-host next to this script. Without either, the script
# says so and deploys nothing.
set -euo pipefail
cd "$(dirname "$0")"
case "${1:-}" in
    beta) host=beta.neopbx.org ;;
    production) host=neopbx.org ;;
    *) sed -n '2,4p' "$0"; exit 2 ;;
esac
ssh_host="${DEPLOY_SSH_HOST:-$(cat .deploy-host 2>/dev/null || true)}"
if [ -z "$ssh_host" ]; then
    echo "No web server set (DEPLOY_SSH_HOST or .deploy-host), so nothing is deployed to https://$host." >&2
    exit 0
fi
SITE_URL="https://$host" node build.ts
# /var/www belongs to root, so the folders are made and swapped with sudo
tar -C dist -cf - . | ssh -o BatchMode=yes "$ssh_host" "
    set -e
    sudo rm -rf /var/www/$host.new
    sudo mkdir /var/www/$host.new
    sudo chown ubuntu:www-data /var/www/$host.new
    tar -C /var/www/$host.new -xf -
    chmod -R a+rX /var/www/$host.new
    sudo rm -rf /var/www/$host.old
    if [ -d /var/www/$host ]; then sudo mv /var/www/$host /var/www/$host.old; fi
    sudo mv /var/www/$host.new /var/www/$host
"
echo "Deployed to https://$host"
