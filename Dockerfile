# syntax=docker/dockerfile:1
# Etapa 1: build estático de Next.js (en la Mac o en GitHub Actions, nunca en el droplet)
# corre en la arquitectura de quien construye (Mac arm64 o Actions amd64): el resultado es HTML, no binarios
FROM --platform=$BUILDPLATFORM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Etapa 2: solo nginx con los archivos estáticos (~25 MB)
FROM nginx:1.29-alpine
LABEL dev.adrianlopez.site="true" \
      org.opencontainers.image.source="https://github.com/hiimadrianlopez/adrianlopez.dev"
RUN rm -f /etc/nginx/conf.d/default.conf
COPY deploy/nginx/site.conf /etc/nginx/conf.d/site.conf
COPY deploy/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /app/out /usr/share/nginx/html
# carpeta privada vacía por defecto; en el droplet se monta encima (solo lectura)
RUN mkdir -p /srv/private
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
