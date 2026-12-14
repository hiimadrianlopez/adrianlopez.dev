FROM node:24-alpine
LABEL dev.adrianlopez.site="true"
WORKDIR /app
COPY server.mjs .
USER node
ENV NODE_ENV=production
EXPOSE 9000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:9000/healthz || exit 1
CMD ["node", "--max-old-space-size=32", "server.mjs"]
