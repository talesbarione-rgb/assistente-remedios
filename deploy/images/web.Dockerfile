# Caddy com a página de espera já com a marca. Contexto de build: raiz do repositório.
FROM node:22-alpine AS site
WORKDIR /w
ARG MARCA="Bem Lembrado"
ARG CONTATO="contato@obemlembrado.com.br"
COPY site ./site
COPY scripts/build-site.mjs ./scripts/build-site.mjs
RUN MARCA="$MARCA" CONTATO="$CONTATO" node scripts/build-site.mjs

FROM caddy:2
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=site /w/site_build /srv/site
