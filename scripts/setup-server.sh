#!/bin/bash
# EDU-X — Hetzner VPS ilk kurulum scripti (Ubuntu 22.04)
# Kullanım:
#   bash setup-server.sh          → sadece Docker + firewall (domain olmadan)
#   bash setup-server.sh edux.com → Docker + SSL sertifikası

set -e

DOMAIN="${1:-}"

echo "==> [1/3] Sistem güncelleme"
apt-get update -qq && apt-get upgrade -y -qq

echo "==> [2/3] Docker kurulumu"
apt-get install -y -qq ca-certificates curl gnupg git
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list
apt-get update -qq
apt-get install -y -qq docker-ce docker-ce-cli containerd.io docker-compose-plugin

echo "==> [3/3] Firewall (ufw)"
apt-get install -y -qq ufw
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

# ─── Opsiyonel: SSL (sadece domain verilmişse) ────────────────────────────────
if [ -n "$DOMAIN" ]; then
  echo "==> SSL sertifikası al (${DOMAIN})"
  apt-get install -y -qq certbot
  certbot certonly --standalone --non-interactive --agree-tos \
    --email admin@${DOMAIN} \
    -d ${DOMAIN} -d www.${DOMAIN}
  (crontab -l 2>/dev/null; echo "0 3 * * * certbot renew --quiet && docker compose -f /opt/edux/docker-compose.prod.yml restart nginx") | crontab -
  echo "SSL kuruldu. deploy.sh (SSL modunda) kullanabilirsin."
else
  echo "Domain belirtilmedi — HTTP modunda devam edilecek."
  echo "Domain hazır olunca: bash setup-server.sh edux.com"
fi

echo ""
echo "=========================================="
echo " Sunucu hazir! Siradaki adimlar:"
echo ""
echo " 1) cd /opt/edux"
echo " 2) cp .env.example .env.production"
echo " 3) nano .env.production   # degerleri doldur"
echo " 4) bash scripts/deploy.sh nossl"
echo "=========================================="
