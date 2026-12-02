# PocketBase com as migrações do projeto. Contexto de build: raiz do repositório.
FROM alpine:3.21
# Versão e checksum conferidos em 2/12/2026 no checksums.txt oficial do release.
ARG PB_VERSION=0.40.6
ARG PB_SHA256=0e1f609158ed945f809f8a02ae012aa0427129c66ebb63c1aee76f2c0309373f
RUN apk add --no-cache ca-certificates wget unzip \
 && wget -q -O /tmp/pb.zip "https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip" \
 && echo "${PB_SHA256}  /tmp/pb.zip" | sha256sum -c - \
 && mkdir -p /pb && unzip -q /tmp/pb.zip pocketbase -d /pb && rm /tmp/pb.zip \
 && apk del unzip
COPY pb_migrations /pb/pb_migrations
COPY pb_hooks /pb/pb_hooks
COPY deploy/images/pb-entrypoint.sh /pb/entrypoint.sh
RUN chmod +x /pb/entrypoint.sh
EXPOSE 8090
ENTRYPOINT ["/pb/entrypoint.sh"]
