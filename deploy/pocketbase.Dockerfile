FROM alpine:3.21
# Versão a confirmar na Tarefa 2 (precisa existir em github.com/pocketbase/pocketbase/releases).
ARG PB_VERSION=0.30.0
ARG TARGETARCH=amd64
RUN apk add --no-cache ca-certificates unzip wget \
 && wget -q -O /tmp/pb.zip "https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_${TARGETARCH}.zip" \
 && mkdir -p /pb && unzip /tmp/pb.zip -d /pb && rm /tmp/pb.zip
WORKDIR /pb
EXPOSE 8090
VOLUME /pb/pb_data
CMD ["/pb/pocketbase", "serve", "--http=0.0.0.0:8090"]
