#!/bin/bash
# EDU-X — Deploy scripti (sunucuda çalıştır)
# Kullanım: bash deploy.sh

set -e
APP_DIR="/opt/edux"

echo "==> Repo güncelle"
cd "$APP_DIR"
git pull origin master

echo "==> Docker build & up"
docker compose -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.prod.yml up -d

echo "==> Sağlık kontrolü (30sn bekle)"
sleep 30
STATUS=$(curl -sf http://localhost:3000/api/health | grep -o '"status":"ok"' || echo "FAIL")
if [ "$STATUS" = '"status":"ok"' ]; then
  echo "OK — uygulama ayakta"
else
  echo "HATA — logları kontrol et: docker compose -f docker-compose.prod.yml logs app"
  exit 1
fi

echo ""
echo "Deploy tamamlandi!"
