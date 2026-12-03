# Caddy com a página de espera já com a marca. Contexto de build: raiz do repositório.
FROM node:22-alpine AS site
WORKDIR /w
ARG MARCA="Bem Lembrado"
ARG CONTATO="contato@obemlembrado.com.br"
COPY site ./site
COPY scripts/build-site.mjs ./scripts/build-site.mjs
RUN MARCA="$MARCA" CONTATO="$CONTATO" node scripts/build-site.mjs
# Fonte Figtree servida pelo próprio site (sem Google Fonts: mais rápido e sem enviar o IP do visitante a terceiros).
RUN npm install --no-save --no-audit --no-fund @fontsource/figtree@5.3.0 \
 && mkdir -p site_build/fonts \
 && cp node_modules/@fontsource/figtree/files/figtree-latin-400-normal.woff2 \
       node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2 \
       node_modules/@fontsource/figtree/files/figtree-latin-800-normal.woff2 site_build/fonts/

FROM caddy:2
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=site /w/site_build /srv/site
