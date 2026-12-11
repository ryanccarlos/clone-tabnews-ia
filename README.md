# clone-tabnews-ia

Implementação do TabNews utilizando agentes de IA. Atualmente, a página
principal mostra o estado de reconstrução do projeto e o total público de
conteúdos publicados no TabNews.

## Banco de dados local

O PostgreSQL 19.0 roda no Docker, com as credenciais de `.env.development`:

```bash
npm run services:up    # sobe o container
npm run services:stop  # para o container
npm run services:down  # remove o container
```

A rota `GET /api/v1/status` informa a data e hora atual e o estado do banco
(versão, máximo de conexões e conexões abertas). Os testes (`npm test`) são
E2E e precisam do banco rodando.
