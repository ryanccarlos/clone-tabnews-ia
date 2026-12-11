# Guia do projeto

## Visão geral

Este projeto é uma implementação do TabNews utilizando Next.js e agentes de
IA no processo de desenvolvimento. O objetivo é construir uma aplicação
próxima ao TabNews, com foco inicial em simplicidade e evolução incremental.

## Objetivo

Construir uma implementação funcional do TabNews, mantendo uma arquitetura
simples e baseada no App Router do Next.js.

Prioridades previstas:

1. Reorganizar a estrutura visual para se parecer com o TabNews.
2. Implementar listagem de conteúdo.
3. Criar páginas de conteúdo individual.
4. Implementar publicação e gerenciamento de publicações.
5. Implementar cadastro e autenticação de usuários.
6. Adicionar comentários e interações no conteúdo.
7. Evoluir o projeto com persistência de dados e APIs conforme necessário.

## Convenções para alterações

- Preservar o App Router em `app/`.
- Usar componentes React e TypeScript.
- Preferir componentes simples e mudanças pequenas e verificáveis.
- Usar `public/` para recursos estáticos.
- Manter a organização do projeto clara e evitar complexidade prematura.
- Não manter arquivos antigos ou duplicados fora da estrutura moderna do
  Next.js.
- Não adicionar arquivos gerados como `node_modules/` ou `.next/` ao Git.
- Validar alterações com os comandos disponíveis no projeto.
- Toda rota (página ou API) precisa de um teste E2E em `tests/`, que faça
  requisições ao servidor de verdade e use o banco de dados de verdade, sem
  mocks. Antes de rodar `npm test`, subir o banco com `npm run services:up`.
- O README deve continuar descrevendo a finalidade atual do projeto.
