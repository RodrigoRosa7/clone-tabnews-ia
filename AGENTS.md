# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) (site brasileiro de notícias e conteúdo sobre tecnologia), implementado com a ajuda de agentes de IA. Veja o `README.md`.

## Stack

- Next.js (App Router, pasta `app/`)
- React
- JavaScript (sem TypeScript)
- PostgreSQL, rodando no Docker (`infra/compose.yaml`), acessado com `pg` (`infra/database.js`)

As versões estão no `package.json`.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: executa o build de produção
- `npm run services:up`: sobe o banco local no Docker, com as credenciais do `.env.development`
- `npm run services:stop`: para o banco local, mantendo os dados
- `npm run services:down`: remove o container do banco local e os dados
- `npm test`: sobe o banco, faz o build, sobe o servidor, roda os testes com Vitest e desliga o servidor (o banco continua no ar)
- `npm run lint`: verifica o código com ESLint
- `npm run lint:fix`: corrige automaticamente o que o ESLint conseguir
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica se os arquivos estão formatados

Depois de alterar código, rode `npm run format` e `npm run lint`.

## Testes

- Toda rota precisa de um teste E2E em `tests/`, que faz a requisição HTTP para o servidor de verdade (o build de produção que o `tests/global-setup.js` sobe) e usa o banco de verdade. Não use mocks do servidor nem do banco.
- O teste de uma rota de API fica em `tests/` espelhando o caminho dela, com o método no nome do arquivo. Por exemplo, `GET /api/v1/status` é testada em `tests/api/v1/status/get.test.js`.
