#!/usr/bin/env bash
# Preparación del droplet para adrianlopez.dev. Se puede correr varias veces: solo hace lo que falta.
#
#   scripts/droplet-setup.sh
#
# 1. Crea /opt/adrianlopez.dev y /opt/adrianlopez.dev/private.
# 2. Si no existe auth.env, lo crea con el token y el chat ID de ../adrianlopez.dev.private/auth.local.env,
#    una clave de sesión nueva (generada en el droplet) y los orígenes de producción. chmod 600.
# 3. nginx del host (archivo propio /etc/nginx/conf.d/adrianlopez.dev.conf; auditi.conf no se toca):
#    - sin certificado: versión provisional solo http
#    - si el DNS ya apunta al droplet: pide el certificado de Let's Encrypt (certbot certonly --nginx),
#      agrega el hook de recarga para las renovaciones e instala la versión https.
#    Siempre respalda el archivo anterior y solo recarga si `nginx -t` pasa.
#
# Variables opcionales: DEPLOY_HOST (auditi-tools), CERTBOT_EMAIL (solo si certbot no tiene cuenta aún).
set -euo pipefail

HOST="${DEPLOY_HOST:-auditi-tools}"
IP=178.128.10.81
DIR=/opt/adrianlopez.dev
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LOCAL_ENV="$ROOT/../adrianlopez.dev.private/auth.local.env"
paso() { printf '\n== %s\n' "$*"; }

paso "Carpetas en $HOST:$DIR"
ssh -o BatchMode=yes "$HOST" "install -d -m 755 $DIR $DIR/private"

paso "auth.env"
if ssh "$HOST" "test -f $DIR/auth.env"; then
  echo "Ya existe; no se modifica."
else
  [ -f "$LOCAL_ENV" ] || { echo "No existe $LOCAL_ENV" >&2; exit 1; }
  # solo token y chat ID viajan (por stdin, sin quedar en argumentos ni en el historial)
  grep -E '^(TELEGRAM_BOT_TOKEN|TELEGRAM_CHAT_ID)=' "$LOCAL_ENV" | ssh "$HOST" "umask 077; set -e
    { cat; echo \"SESSION_SECRET=\$(openssl rand -hex 32)\"
      echo 'ALLOWED_ORIGINS=https://adrianlopez.dev,https://www.adrianlopez.dev'; } > $DIR/auth.env
    chmod 600 $DIR/auth.env
    grep -c '^TELEGRAM_' $DIR/auth.env | grep -qx 2 || { echo 'auth.env incompleto' >&2; exit 1; }"
  echo "Creado (600)."
fi

paso "nginx del host"
scp -q "$ROOT/deploy/nginx/adrianlopez.dev.host.conf" "$HOST:/tmp/adrianlopez.dev.https.conf"
scp -q "$ROOT/deploy/nginx/adrianlopez.dev.bootstrap.conf" "$HOST:/tmp/adrianlopez.dev.http.conf"

ssh "$HOST" "IP='$IP' CERTBOT_EMAIL='${CERTBOT_EMAIL:-}' bash -s" <<'REMOTO'
set -euo pipefail
CONF=/etc/nginx/conf.d/adrianlopez.dev.conf
LIVE=/etc/letsencrypt/live/adrianlopez.dev

instalar() {   # $1 = archivo nuevo
  local bak=""
  if [ -f "$CONF" ]; then
    cmp -s "$1" "$CONF" && { echo "$CONF sin cambios."; return 0; }
    # el respaldo no termina en .conf, así nginx no lo carga (conf.d/*.conf)
    bak="$CONF.bak-$(date +%Y%m%d-%H%M%S)"; cp -a "$CONF" "$bak"
  fi
  cp "$1" "$CONF"
  local out
  if out="$(nginx -t 2>&1)"; then
    systemctl reload nginx; echo "Instalado $CONF y nginx recargado."
  else
    echo "$out" >&2; echo "nginx -t falló; restauro el archivo anterior" >&2
    if [ -n "$bak" ]; then cp -a "$bak" "$CONF"; else rm -f "$CONF"; fi
    exit 1
  fi
}

if [ ! -f "$LIVE/fullchain.pem" ]; then
  instalar /tmp/adrianlopez.dev.http.conf
  dominios=()
  for d in adrianlopez.dev www.adrianlopez.dev; do
    r="$(dig +short A "$d" @1.1.1.1 | tail -1)"
    echo "DNS $d -> ${r:-(sin respuesta)}"
    [ "$r" = "$IP" ] && dominios+=(-d "$d")
  done
  if [ "${#dominios[@]}" -eq 0 ]; then
    echo "El DNS todavía no apunta a $IP: el sitio queda en http provisional. Vuelve a correr este script cuando resuelva."
    exit 0
  fi
  cuenta=(--register-unsafely-without-email)
  ls /etc/letsencrypt/accounts/acme-v02.api.letsencrypt.org/directory/* >/dev/null 2>&1 && cuenta=()
  [ -n "$CERTBOT_EMAIL" ] && cuenta=(-m "$CERTBOT_EMAIL")
  certbot certonly --nginx --non-interactive --agree-tos "${cuenta[@]}" --cert-name adrianlopez.dev "${dominios[@]}"
fi

HOOK=/etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
if [ ! -x "$HOOK" ]; then
  install -d /etc/letsencrypt/renewal-hooks/deploy
  printf '#!/bin/sh\nsystemctl reload nginx\n' > "$HOOK"; chmod 755 "$HOOK"
  echo "Hook de renovación creado: $HOOK"
fi

instalar /tmp/adrianlopez.dev.https.conf
certbot certificates --cert-name adrianlopez.dev 2>/dev/null | grep -E "Domains|Expiry" || true
rm -f /tmp/adrianlopez.dev.http.conf /tmp/adrianlopez.dev.https.conf
REMOTO
