# Assistente de remédios para idosos no WhatsApp

Lembra o idoso de tomar os remédios pelo WhatsApp, confirma a tomada, avisa a família quando algo foge do normal, inclui a cuidadora por turno e ajuda a reconhecer golpes.

- Marca: **Bem Lembrado** (decidida em 2/12/2026). Domínio principal: `obemlembrado.com.br`; reserva: `bemlembrado.app.br`, redirecionando para o principal.
- Desenho do produto (aprovado): https://claude.ai/artifact/6EFjuAxR6hpRqSHucYirsk
- Plano de construção: [`docs/superpowers/plans/2026-12-01-assistente-remedios.md`](docs/superpowers/plans/2026-12-01-assistente-remedios.md)

## Publicação

- O GitHub Actions (`.github/workflows/publish.yml`) testa e monta três imagens a cada envio: `app`, `pb` (PocketBase com as migrações) e `web` (Caddy com a página), em `ghcr.io/talesbarione-rgb/bemlembrado`.
- O VPS (Hostinger, Campinas) roda `deploy/hostinger/docker-compose.yml` pelo Gerenciador Docker da Hostinger. Para atualizar: "Update project" no projeto `bemlembrado`.
- Senhas internas são geradas no próprio servidor (`deploy/images/pb-entrypoint.sh`). O administrador do PocketBase é criado pelo dono, pelo link de instalação do painel.

Repositório privado.
