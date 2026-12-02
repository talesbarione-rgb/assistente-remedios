#!/bin/sh
# Gera no próprio servidor, uma única vez, a senha da conta de serviço do app
# (guardada no volume /secrets, legível só pelo usuário 1000 do container do app).
set -e
if [ ! -s /secrets/pb_service_password ]; then
  umask 077
  head -c 64 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 40 > /secrets/pb_service_password
fi
chown 1000:1000 /secrets/pb_service_password
chmod 400 /secrets/pb_service_password
PB_SERVICE_PASSWORD="$(cat /secrets/pb_service_password)"
export PB_SERVICE_PASSWORD
exec /pb/pocketbase serve --http=0.0.0.0:8090 --dir=/pb/pb_data --migrationsDir=/pb/pb_migrations --hooksDir=/pb/pb_hooks --automigrate=false
