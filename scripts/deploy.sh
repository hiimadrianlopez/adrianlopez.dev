#!/usr/bin/env bash
# Despliegue desde la Mac al droplet auditi-tools, sin GitHub Actions.
#
#   scripts/deploy.sh                 construye, sube y levanta sitio + auth + diagramas privados
#   scripts/deploy.sh --sin-privado   igual, pero no toca /projects/
#   scripts/deploy.sh --solo-privado  solo sincroniza los diagramas (sin construir imágenes)
#
# Variables opcionales: DEPLOY_HOST (por defecto auditi-tools).
#
# Las imágenes se construyen aquí (linux/amd64) y viajan por SSH con docker save | docker load:
# el droplet no compila nada (1 GB de RAM compartido con auditi). Requisito previo, una sola vez:
# scripts/droplet-setup.sh (carpeta, auth.env y nginx del host).
set -euo pipefail

HOST="${DEPLOY_HOST:-auditi-tools}"
DIR=/opt/adrianlopez.dev
IMAGE=ghcr.io/hiimadrianlopez/adrianlopez.dev
AUTH_IMAGE=ghcr.io/hiimadrianlopez/adrianlopez.dev-auth
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PRIVATE_SRC="$ROOT/../adrianlopez.dev.private/arquitecturas/"

PRIVADO=1; IMAGENES=1
case "${1:-}" in
  "") ;;
  --sin-privado)  PRIVADO=0 ;;
  --solo-privado) IMAGENES=0 ;;
  *) echo "uso: $0 [--sin-privado | --solo-privado]" >&2; exit 2 ;;
esac

cd "$ROOT"
paso() { printf '\n== %s\n' "$*"; }

paso "Conexión con $HOST"
ssh -o BatchMode=yes -o ConnectTimeout=10 "$HOST" "test -f $DIR/auth.env" \
  || { echo "Falta $DIR/auth.env en $HOST. Corre primero scripts/droplet-setup.sh" >&2; exit 1; }

if [ "$PRIVADO" = 1 ]; then
  paso "Diagramas privados -> $HOST:$DIR/private/"
  [ -f "$PRIVATE_SRC/index.html" ] || { echo "No existe $PRIVATE_SRC/index.html" >&2; exit 1; }
  rsync -az --delete "$PRIVATE_SRC" "$HOST:$DIR/private/"
  ssh "$HOST" "chmod -R u=rwX,go=rX $DIR/private"   # el rsync de macOS no tiene --chmod
fi

if [ "$IMAGENES" = 1 ]; then
  # etiqueta: commit si hay git (con -dirty si hay cambios sin commitear); si no, fecha y hora
  if git rev-parse --git-dir >/dev/null 2>&1 && git rev-parse HEAD >/dev/null 2>&1; then
    TAG="sha-$(git rev-parse --short=7 HEAD)"
    [ -n "$(git status --porcelain)" ] && TAG="$TAG-dirty-$(date +%H%M%S)"
  else
    TAG="local-$(date +%Y%m%d-%H%M%S)"
  fi

  paso "Construyendo imágenes $TAG (linux/amd64)"
  docker buildx build --platform linux/amd64 --load -t "$IMAGE:$TAG" .
  docker buildx build --platform linux/amd64 --load -t "$AUTH_IMAGE:$TAG" ./auth

  paso "Subiendo imágenes y compose a $HOST"
  rsync -az deploy/compose.yml deploy/remote-deploy.sh "$HOST:$DIR/"
  docker save "$IMAGE:$TAG" "$AUTH_IMAGE:$TAG" | gzip -1 | ssh "$HOST" 'gunzip | docker load'

  paso "Levantando contenedores"
  ssh "$HOST" "TAG='$TAG' DIR='$DIR' bash -s" <<'REMOTO'
set -euo pipefail
cd "$DIR"
C=(docker compose -p adrianlopez-dev -f "$DIR/compose.yml")
PREV="$(grep -s '^TAG=' .env | cut -d= -f2 || true)"
echo "TAG=$TAG" > .env
if ! "${C[@]}" up -d --wait --wait-timeout 60 web auth; then
  echo "Falló el arranque de $TAG; regreso a ${PREV:-ninguna}" >&2
  if [ -n "$PREV" ]; then echo "TAG=$PREV" > .env; "${C[@]}" up -d web auth; fi
  exit 1
fi
# imágenes viejas de ESTE sitio (más de 7 días y sin usar); las de auditi no se tocan
docker image prune -af --filter "label=dev.adrianlopez.site=true" --filter "until=168h" >/dev/null
"${C[@]}" ps --format "table {{.Name}}\t{{.Status}}"
REMOTO
fi

paso "Verificación"
if [ "$(dig +short A adrianlopez.dev @1.1.1.1 | tail -1)" = "178.128.10.81" ]; then
  for u in https://adrianlopez.dev/es/ https://adrianlopez.dev/en/ https://adrianlopez.dev/projects/; do
    printf '%-40s %s\n' "$u" "$(curl -s -o /dev/null -w '%{http_code}' "$u" || echo error)"
  done
  echo "(/projects/ debe responder 302: manda a la página de acceso)"
else
  echo "El DNS de adrianlopez.dev todavía no apunta al droplet; pruebo dentro del droplet:"
  ssh "$HOST" 'for p in /es/ /en/ /projects/; do printf "%-12s %s\n" "$p" "$(curl -s -o /dev/null -w "%{http_code}" -H "Host: adrianlopez.dev" http://127.0.0.1:8088$p)"; done'
fi
echo "Listo."
