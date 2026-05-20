#!/bin/bash
# EDU-X — Deploy scripti (sunucuda çalıştır)
# Kullanım:
#   bash deploy.sh          → SSL'li (domain gerekli)
#   bash deploy.sh nossl    → IP adresiyle, SSL olmadan

set -e
APP_DIR="/opt/edux"
MODE="${1:-ssl}"

if [ "$MODE" = "nossl" ]; then
  COMPOSE_FILE="docker-compose.nossl.yml"
else
  COMPOSE_FILE="docker-compose.prod.yml"
fi

echo "==> Repo güncelle"
cd "$APP_DIR"
git pull origin master

echo "==> Docker build & up ($COMPOSE_FILE)"
docker compose -f "$COMPOSE_FILE" build --no-cache
docker compose -f "$COMPOSE_FILE" up -d

echo "==> Sağlık kontrolü (30sn bekle)"
sleep 30
STATUS=$(curl -sf http://localhost/api/health 2>/dev/null | grep -o '"status":"ok"' || \
         curl -sf http://localhost:3000/api/health 2>/dev/null | grep -o '"status":"ok"' || echo "FAIL")

if [ "$STATUS" = '"status":"ok"' ]; then
  echo "OK — uygulama ayakta"
else
  echo "HATA — logları kontrol et:"
  echo "  docker compose -f $COMPOSE_FILE logs app"
  exit 1
fi

echo ""
echo "Deploy tamamlandi!"
