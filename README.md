# adrianlopez.dev

CV personal en español e inglés. Next.js (React) exportado como HTML estático y servido por un contenedor `nginx:alpine` en el droplet.

## Estructura

- `content/cv.ts`: todo el contenido del CV (es/en). La web y los PDF salen de aquí.
- `app/[lang]/`: Profile/CV (`/es/`, `/en/`), "Los mares tranquilos no hacen buenos marineros" (`/es/smooth-seas/`, `/en/smooth-seas/`; las URLs viejas `/es/aprendiendo/` y `/en/learning/` redirigen con 301) y acceso a proyectos (`/es/acceso/`, `/en/acceso/`). `app/global-not-found.tsx` es la página 404.
- `public/css/core.css` y `public/css/site.css`: el único estilo del sitio. Colores de la paleta del runbook DMS (claro por defecto, oscuro automático con `prefers-color-scheme`), tipografía y ancho (1120px) del doc-designer. La barra superior ocupa todo el ancho y se queda fija; en los cursos la navegación de la lección se apila debajo. `core.css` (fuentes, colores, escala tipográfica, barra superior y pie) lo cargan todas las páginas, incluidos los cursos y `/projects/`; `site.css` tiene los componentes. Las fuentes están en `public/fonts/` con nombres fijos.
- `auth/`: servicio sin dependencias que envía el código de acceso por Telegram y firma la cookie de sesión de `/projects/`.
- `public/cursos/`: apuntes de CCAR-F y AI-DLC (`scripts/sync-courses.py` los regenera desde `~/Documents/Dev/learn` con la barra, el pie, los colores y la tipografía del sitio). Solo en español: sin enlace EN.
- `public/cv/`: PDF del CV (`npm run cv`, requiere pdflatex).
- `deploy/`: Dockerfile de nginx, compose del droplet, vhost del host y script de despliegue.
- La sección privada `/projects/` (español) y `/projects/en/` (inglés, el mismo `index.html`) NO vive en este repo: está en `../adrianlopez.dev.private/arquitecturas` (la genera `../adrianlopez.dev.private/excalidraw/build.py`) y se sube con `scripts/deploy.sh` (o solo ella con `scripts/deploy.sh --solo-privado`).
- `scripts/droplet-setup.sh` y `scripts/deploy.sh`: preparación del droplet y despliegue desde la Mac (ver abajo).

## Local

```bash
npm install
npm run dev                                     # desarrollo en http://localhost:3000/es/
docker compose -f compose.local.yml up --build -d   # mismo contenedor que producción en http://localhost:8088
```

En local, `/projects/` pide un código por Telegram igual que en producción. El servicio `auth` lee `../adrianlopez.dev.private/auth.local.env` (token del bot, chat ID, clave de sesión y `ALLOWED_ORIGINS=http://localhost:8088,http://127.0.0.1:8088`).

## Despliegue

El sitio corre en el droplet `auditi-tools` (178.128.10.81), aislado de auditi: proyecto compose `adrianlopez-dev` en `/opt/adrianlopez.dev`, contenedores `adrianlopez-dev-web-1` (nginx en `127.0.0.1:8088`) y `adrianlopez-dev-auth-1` (códigos por Telegram, sin puertos), y un archivo propio en el nginx del host (`/etc/nginx/conf.d/adrianlopez.dev.conf`). `auditi.conf` no se toca.

```
Mac: docker buildx (linux/amd64) -> docker save | ssh | docker load -> docker compose up -d --wait
navegador -> nginx del host (:80/:443, Let's Encrypt) -> 127.0.0.1:8088 -> contenedor web (:8080)
                                                          /projects/ pregunta a auth (:9000, red interna)
```

Las imágenes se construyen en la Mac: el droplet no compila nada (tiene 1 GB de RAM compartido con auditi).

Hay dos formas de desplegar: con el script (recomendado) o a mano. También existe un flujo con GitHub Actions, descrito en `DEPLOY.md`.

Requisitos en la Mac:
- Docker Desktop con buildx.
- Acceso `ssh auditi-tools` (ya configurado en `~/.ssh/config`).
- La carpeta `../adrianlopez.dev.private/` con `auth.local.env` y `arquitecturas/`.

### 1. Preparación (una sola vez)

```bash
scripts/droplet-setup.sh
```

El script se puede correr varias veces: solo hace lo que falta.

1. Crea `/opt/adrianlopez.dev` y `/opt/adrianlopez.dev/private`.
2. Crea `/opt/adrianlopez.dev/auth.env` (chmod 600) si no existe:
   - el token del bot y el chat ID salen de `auth.local.env` y viajan por stdin;
   - la clave de sesión se genera en el droplet;
   - los orígenes permitidos son `https://adrianlopez.dev` y `https://www.adrianlopez.dev`.
3. Instala el nginx del host:
   - Si el DNS todavía no apunta al droplet, deja la versión provisional solo http (`deploy/nginx/adrianlopez.dev.bootstrap.conf`).
   - En cuanto el DNS resuelve:
     - pide el certificado con `certbot certonly --nginx`;
     - agrega un hook para que nginx se recargue en cada renovación;
     - instala la versión https (`deploy/nginx/adrianlopez.dev.host.conf`).

   Siempre respalda el archivo anterior y solo recarga si `nginx -t` pasa.

#### DNS en Squarespace

El dominio está registrado en Squarespace. Para que resuelva:

1. Squarespace > Domains > `adrianlopez.dev` > DNS > Nameservers: elige **Use Squarespace nameservers**. Hoy apuntan a Route 53 (`ns-*.awsdns-*`), donde ya no existe la zona.
2. En DNS Settings, borra los registros predeterminados de Squarespace (bloque "Squarespace Defaults").
3. Agrega estos registros personalizados:

| Host | Tipo | Valor |
|---|---|---|
| `@` | A | `178.128.10.81` |
| `www` | A | `178.128.10.81` |

Comprueba con `dig +short adrianlopez.dev @1.1.1.1` (debe mostrar `178.128.10.81`; el cambio de nameservers puede tardar unas horas). Después vuelve a correr `scripts/droplet-setup.sh` para activar https.

### 2. Desplegar cada cambio (script)

```bash
scripts/deploy.sh                  # sitio + auth + diagramas privados
scripts/deploy.sh --sin-privado    # sin tocar /projects/
scripts/deploy.sh --solo-privado   # solo los diagramas, sin construir imágenes
```

El script hace lo siguiente:
1. Revisa que exista `auth.env` en el droplet.
2. Sincroniza `../adrianlopez.dev.private/arquitecturas/` con `/opt/adrianlopez.dev/private/`.
3. Construye las dos imágenes para `linux/amd64`. La etiqueta es `sha-<commit>`; si la carpeta todavía no es repo git, usa `local-<fecha>`.
4. Sube `compose.yml` y las imágenes por SSH.
5. Las levanta con `docker compose up -d --wait`. Si no arrancan sanas, regresa a la etiqueta anterior.
6. Borra solo imágenes viejas de este sitio (más de 7 días y sin usar).
7. Verifica `/es/`, `/en/` y `/projects/`.

Un despliegue completo tarda unos 2 minutos.

### 3. Desplegar a mano (sin script)

Desde la raíz del repo, en la Mac:

```bash
# 0) etiqueta de esta versión
TAG=local-$(date +%Y%m%d-%H%M%S)
IMAGE=ghcr.io/hiimadrianlopez/adrianlopez.dev
AUTH_IMAGE=ghcr.io/hiimadrianlopez/adrianlopez.dev-auth

# 1) construir las imágenes para el droplet (amd64)
docker buildx build --platform linux/amd64 --load -t $IMAGE:$TAG .
docker buildx build --platform linux/amd64 --load -t $AUTH_IMAGE:$TAG ./auth

# 2) subir compose e imágenes
rsync -az deploy/compose.yml deploy/remote-deploy.sh auditi-tools:/opt/adrianlopez.dev/
docker save $IMAGE:$TAG $AUTH_IMAGE:$TAG | gzip -1 | ssh auditi-tools 'gunzip | docker load'

# 3) diagramas privados (opcional)
rsync -az --delete ../adrianlopez.dev.private/arquitecturas/ auditi-tools:/opt/adrianlopez.dev/private/
ssh auditi-tools 'chmod -R u=rwX,go=rX /opt/adrianlopez.dev/private'

# 4) levantar con la nueva etiqueta
ssh auditi-tools "cd /opt/adrianlopez.dev && echo TAG=$TAG > .env && \
  docker compose -p adrianlopez-dev -f compose.yml up -d --wait --wait-timeout 60 web auth && \
  docker compose -p adrianlopez-dev -f compose.yml ps"

# 5) verificar
curl -sI https://adrianlopez.dev/es/ | head -1     # HTTP/2 200
curl -sI https://adrianlopez.dev/projects/ | head -1   # 302 a la página de acceso
```

Antes de que el DNS resuelva, verifica contra la IP: `curl -sI --resolve adrianlopez.dev:80:178.128.10.81 http://adrianlopez.dev/es/`.

### Regresar a una versión anterior

```bash
ssh auditi-tools 'docker images ghcr.io/hiimadrianlopez/adrianlopez.dev --format "{{.Tag}}"'   # etiquetas disponibles
ssh auditi-tools 'cd /opt/adrianlopez.dev && echo TAG=<etiqueta> > .env && docker compose -p adrianlopez-dev -f compose.yml up -d --wait web auth'
```

### Logs y estado

```bash
ssh auditi-tools 'docker compose -p adrianlopez-dev -f /opt/adrianlopez.dev/compose.yml logs --tail=50 web auth'
ssh auditi-tools 'docker ps --format "{{.Names}}\t{{.Status}}"'   # los 6 de auditi + los 2 del sitio
```
