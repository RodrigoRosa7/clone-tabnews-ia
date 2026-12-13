# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) (site brasileiro de notícias e conteúdo sobre tecnologia), implementado com a ajuda de agentes de IA. Veja o `README.md`.

## Stack

- Next.js (App Router, pasta `app/`)
- React
- JavaScript (sem TypeScript)

As versões estão no `package.json`.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: executa o build de produção
- `npm test`: faz o build, sobe o servidor, roda os testes com Vitest e desliga o servidor
- `npm run lint`: verifica o código com ESLint
- `npm run lint:fix`: corrige automaticamente o que o ESLint conseguir
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica se os arquivos estão formatados

Depois de alterar código, rode `npm run format` e `npm run lint`.
