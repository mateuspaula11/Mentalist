# Mentalist

Segundo Cérebro técnico privado para dois irmãos desenvolvedores — um focado em Cibersegurança e outro em Web e Inteligência Artificial — para armazenar, sintetizar e conectar conhecimento técnico com segurança e produtividade.

## Monorepo

- `apps/web`: interface React + TypeScript com Vite.
- `apps/api`: API Node.js + NestJS + TypeScript.
- `packages/shared`: contratos, tipos e schemas compartilhados.
- Prisma 7 com PostgreSQL e pgAdmin via Docker Compose.

## Requisitos

- Node.js 22 ou superior.
- pnpm 10.
- Docker com Docker Compose plugin para o banco local.

## Configuração local

1. Instale as dependências: `pnpm install`.
2. Copie `.env.example` para `.env` e substitua todos os valores de exemplo por credenciais locais seguras.
3. Suba PostgreSQL e pgAdmin: `docker compose up -d`.
4. Gere o Prisma Client e confira os tipos: `pnpm typecheck`.
5. Crie e aplique a migração inicial: `pnpm --filter @mentalist/api prisma:migrate:dev` (o Prisma pedirá um nome para a migração).
6. Inicie API e frontend: `pnpm dev`.

O pgAdmin ficará disponível em `http://localhost:5050`. Para conectar ao banco pelo pgAdmin, use `postgres` como host dentro da rede do Compose, além das credenciais do `.env`.

## Scripts da raiz

- `pnpm dev`: inicia API e frontend em modo de desenvolvimento.
- `pnpm typecheck`: gera os artefatos necessários e verifica os tipos.
- `pnpm lint`: executa ESLint nos workspaces.
- `pnpm build`: gera Prisma Client e compila os workspaces.

Não commite `.env` nem credenciais. Conteúdo externo, anexos e entradas de IA devem ser tratados como dados não confiáveis; delimitadores não substituem validação, controle de permissões e proteção contra prompt injection.
