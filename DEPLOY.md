# Despliegue en el droplet `auditi-tools`

> Despliegue desde la Mac (el que se usa hoy): `scripts/droplet-setup.sh` una vez y `scripts/deploy.sh` en cada cambio. Ver la sección "Despliegue" del `README.md`, que también trae los pasos manuales y el DNS en Squarespace.
> Este documento describe el flujo alternativo con GitHub Actions. `droplet-setup.sh` ya cubre las secciones 1 (carpetas y `auth.env`), 4 (certificado y nginx) y 5 (diagramas). Para Actions faltan el usuario `deploy` y su llave (secciones 1 y 2), los secrets (sección 3) y `chown -R deploy:deploy /opt/adrianlopez.dev`.

El sitio corre aislado de auditi:

- Proyecto compose `adrianlopez-dev`; auditi es `auditoria-financiera`.
- Contenedores `adrianlopez-dev-web-1` (nginx, en `127.0.0.1:8088`) y `adrianlopez-dev-auth-1` (códigos por Telegram, sin puertos publicados). Los puertos que ocupa auditi son 8080, 4000, 5432, 9000-9001, 51821 y 51820/udp.
- Memoria limitada (32 MB web, 64 MB auth) y sistema de archivos de solo lectura.
- Carpeta `/opt/adrianlopez.dev`; auditi vive en `/root/home`.
- nginx del host: archivo nuevo `/etc/nginx/conf.d/adrianlopez.dev.conf`. `auditi.conf` no se toca.

```
GitHub (push a master)
  -> Actions: docker build -> ghcr.io/hiimadrianlopez/adrianlopez.dev:sha-xxxxxxx
                            -> ghcr.io/hiimadrianlopez/adrianlopez.dev-auth:sha-xxxxxxx
  -> ssh deploy@droplet "sha-xxxxxxx"   (la llave solo puede correr remote-deploy.sh)
       -> docker compose -p adrianlopez-dev pull + up -d --wait
navegador -> nginx del host (:443, Let's Encrypt) -> 127.0.0.1:8088 -> contenedor nginx (:8080)
                                                         /projects/ pregunta a auth (:9000, red interna)
```

## 1. Preparación del droplet (una sola vez, como root)

```bash
# 0) confirmar que 8088 está libre
ss -ltnp | grep -w 8088 || echo "8088 libre"

# 1) usuario de despliegue (necesita el grupo docker para hacer pull/up)
adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy

# 2) carpeta del sitio
install -d -o deploy -g deploy -m 755 /opt/adrianlopez.dev
install -d -o deploy -g deploy -m 755 /opt/adrianlopez.dev/private
```

Desde tu laptop, copia el compose y el script de despliegue:

```bash
scp deploy/compose.yml deploy/remote-deploy.sh auditi-tools:/opt/adrianlopez.dev/
ssh auditi-tools 'chown root:root /opt/adrianlopez.dev/remote-deploy.sh /opt/adrianlopez.dev/compose.yml && chmod 755 /opt/adrianlopez.dev/remote-deploy.sh && chmod 644 /opt/adrianlopez.dev/compose.yml && chown deploy:deploy /opt/adrianlopez.dev'
```

Secretos del acceso a `/projects/` (código por Telegram). Antes, en Telegram, revoca el token que se usó en pruebas (`/revoke` en @BotFather) y usa el nuevo. El comando pide el token y tu chat ID sin mostrarlos ni dejarlos en el historial; la clave de sesión se genera en el droplet:

```bash
ssh -t auditi-tools 'set -e; umask 077
  read -rsp "Token del bot: " T; echo; read -rp "Chat ID: " C
  printf "TELEGRAM_BOT_TOKEN=%s\nTELEGRAM_CHAT_ID=%s\nSESSION_SECRET=%s\nALLOWED_ORIGINS=https://adrianlopez.dev,https://www.adrianlopez.dev\n" \
    "$T" "$C" "$(openssl rand -hex 32)" > /opt/adrianlopez.dev/auth.env
  chown deploy:deploy /opt/adrianlopez.dev/auth.env && chmod 600 /opt/adrianlopez.dev/auth.env'
```

`auth.env` nunca entra al repo. Si cambias `SESSION_SECRET`, se cierran todas las sesiones abiertas.

## 2. Llave SSH solo para GitHub Actions

En tu laptop, genera una llave nueva, sin passphrase y solo para esto:

```bash
ssh-keygen -t ed25519 -N "" -C "gha-deploy@adrianlopez.dev" -f ~/.ssh/adrianlopez_dev_deploy
```

En el droplet, autorízala atada al script (forced command, sin shell ni túneles):

```bash
PUB=$(cat ~/.ssh/adrianlopez_dev_deploy.pub)
ssh auditi-tools "install -d -o deploy -g deploy -m 700 /home/deploy/.ssh && \
  echo 'command=\"/opt/adrianlopez.dev/remote-deploy.sh\",no-pty,no-port-forwarding,no-agent-forwarding,no-X11-forwarding $PUB' >> /home/deploy/.ssh/authorized_keys && \
  chown deploy:deploy /home/deploy/.ssh/authorized_keys && chmod 600 /home/deploy/.ssh/authorized_keys"
```

## 3. Secrets en GitHub

En Settings > Environments, crea el entorno `production` y agrega estos secrets:

- `DEPLOY_SSH_KEY`: contenido de `~/.ssh/adrianlopez_dev_deploy` (la privada)
- `DEPLOY_HOST`: `178.128.10.81`
- `DEPLOY_USER`: `deploy`
- `DEPLOY_KNOWN_HOSTS`: salida de `ssh-keyscan -t ed25519 178.128.10.81`

Con `gh`:

```bash
gh secret set DEPLOY_SSH_KEY  --env production < ~/.ssh/adrianlopez_dev_deploy
gh secret set DEPLOY_HOST     --env production --body 178.128.10.81
gh secret set DEPLOY_USER     --env production --body deploy
ssh-keyscan -t ed25519 178.128.10.81 | gh secret set DEPLOY_KNOWN_HOSTS --env production
```

Después del primer push, las dos imágenes en GHCR quedan privadas. En GitHub > Packages, abre `adrianlopez.dev` y `adrianlopez.dev-auth` y en Package settings cambia la visibilidad a **Public**: la primera solo contiene el sitio público y la segunda solo el código del servicio, sin secretos (esos viven en `auth.env`). Si prefieres dejarlas privadas, en el droplet ejecuta `docker login ghcr.io` como `deploy` con un token de solo `read:packages`.

## 4. DNS, certificado y nginx del host

En tu proveedor de DNS crea dos registros `A`: `adrianlopez.dev` y `www.adrianlopez.dev`, ambos a `178.128.10.81` (y `AAAA` si el droplet tiene IPv6). Espera a que resuelvan (`dig +short adrianlopez.dev`) antes de pedir el certificado.

Certificado de Let's Encrypt. `certonly` no modifica ningún archivo de nginx (tampoco `auditi.conf`); el plugin solo agrega un bloque temporal para validar el dominio:

```bash
ssh auditi-tools 'set -e
  command -v certbot || (apt-get update && apt-get install -y certbot python3-certbot-nginx)
  certbot certonly --nginx -d adrianlopez.dev -d www.adrianlopez.dev --non-interactive --agree-tos -m <tu-correo>
  systemctl list-timers | grep -i certbot     # renovación automática'
```

Para que nginx tome el certificado renovado, agrega un hook de recarga (una sola vez):

```bash
ssh auditi-tools 'printf "#!/bin/sh\nsystemctl reload nginx\n" > /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
  chmod 755 /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
  certbot renew --dry-run'
```

Instalar el vhost (respaldo primero; si `nginx -t` falla no se recarga nada):

```bash
scp deploy/nginx/adrianlopez.dev.host.conf auditi-tools:/tmp/adrianlopez.dev.conf
ssh auditi-tools 'set -e
  cp -a /etc/nginx /root/nginx-backup-$(date +%Y%m%d-%H%M)
  mv /tmp/adrianlopez.dev.conf /etc/nginx/conf.d/adrianlopez.dev.conf
  nginx -t && systemctl reload nginx'
```

Firewall: si `ufw` está activo, confirma que 80 y 443 estén abiertos (`ufw status`); auditi probablemente ya los usa.

## 5. Sección privada

```bash
scripts/deploy-private.sh          # rsync de ../adrianlopez.dev.private/arquitecturas al droplet
```

## 6. Comprobar que auditi sigue igual

```bash
ssh auditi-tools 'docker ps --format "{{.Names}}\t{{.Status}}"'   # los 6 de auditi + adrianlopez-dev-web-1 y adrianlopez-dev-auth-1
```

## Rollback

```bash
ssh auditi-tools 'cd /opt/adrianlopez.dev && sudo -u deploy SSH_ORIGINAL_COMMAND=sha-<anterior> ./remote-deploy.sh'
```
