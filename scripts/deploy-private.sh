#!/usr/bin/env bash
# Sube la sección privada /projects (diagramas) al droplet. Las imágenes NO están en el repo:
# viven en ../adrianlopez.dev.private/arquitecturas (fuera de git).
# Uso: scripts/deploy-private.sh [host-ssh]   (por defecto: auditi-tools)
set -euo pipefail
HOST="${1:-auditi-tools}"
SRC="$(cd "$(dirname "$0")/../.." && pwd)/adrianlopez.dev.private/arquitecturas/"
[ -f "$SRC/index.html" ] || { echo "No existe $SRC"; exit 1; }
rsync -avz --delete "$SRC" "$HOST:/opt/adrianlopez.dev/private/"
ssh "$HOST" "chmod -R u=rwX,go=rX /opt/adrianlopez.dev/private"   # el rsync de macOS no tiene --chmod
echo "Listo: https://adrianlopez.dev/projects/"
