#!/usr/bin/env bash
# Vive en el droplet: /opt/adrianlopez.dev/remote-deploy.sh (dueño root, modo 755).
# La llave de GitHub Actions está atada a este script con command="..." en authorized_keys,
# así que esa llave no puede abrir una shell ni ejecutar otra cosa.
# Recibe un solo argumento (vía SSH_ORIGINAL_COMMAND): la etiqueta de la imagen, p. ej. sha-1a2b3c4
set -euo pipefail

TAG="${SSH_ORIGINAL_COMMAND:-${1:-}}"
if [[ ! "$TAG" =~ ^sha-[0-9a-f]{7}$ ]]; then
  echo "etiqueta inválida: '$TAG'" >&2
  exit 2
fi

cd /opt/adrianlopez.dev
C=(docker compose -p adrianlopez-dev -f /opt/adrianlopez.dev/compose.yml)

PREV="$(grep -s '^TAG=' .env | cut -d= -f2 || true)"
echo "TAG=$TAG" > .env

# web (nginx con el sitio) y auth (códigos por Telegram) siempre con la misma etiqueta
"${C[@]}" pull web auth
if ! "${C[@]}" up -d --wait --wait-timeout 60 web auth; then
  echo "falló el arranque de $TAG; regreso a ${PREV:-latest}" >&2
  echo "TAG=${PREV:-latest}" > .env
  "${C[@]}" up -d web auth
  exit 1
fi

# borra solo imágenes viejas de ESTE sitio (etiqueta propia); las de auditi no se tocan
docker image prune -af --filter "label=dev.adrianlopez.site=true" --filter "until=168h" >/dev/null
"${C[@]}" ps
