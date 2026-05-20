#!/bin/bash
# EDU-X — Hetzner VPS ilk kurulum scripti (Ubuntu 22.04)
# Kullanım: bash setup-server.sh

set -e

DOMAIN="${1:-edux.com}"   # bash setup-server.sh edux.com

echo "==> [1/6] Sistem güncelleme"
apt-get update -qq && apt-get upgrade -y -qq

echo "==> [2/6] Docker kurulumu"
apt-get install -y -qq ca-certificates curl gnupg
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list
apt-get update -qq
apt-get install -y -qq docker-ce docker-ce-cli containerd.io docker-compose-plugin

echo "==> [3/6] Certbot kurulumu (SSL)"
apt-get install -y -qq certbot

echo "==> [4/6] Firewall (ufw)"
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

echo "==> [5/6] SSL sertifikası al (${DOMAIN})"
certbot certonly --standalone --non-interactive --agree-tos \
  --email admin@${DOMAIN} \
  -d ${DOMAIN} -d www.${DOMAIN} || echo "SSL UYARI: sertifika alinamadi, domain DNS'i kontrol et"

echo "==> [6/6] Otomatik SSL yenileme (cron)"
(crontab -l 2>/dev/null; echo "0 3 * * * certbot renew --quiet && docker compose -f /opt/edux/docker-compose.prod.yml restart nginx") | crontab -

echo ""
echo "=========================================="
echo " Sunucu kurulumu tamamlandi!"
echo " Siradaki adim: deploy.sh calistir"
echo "=========================================="
