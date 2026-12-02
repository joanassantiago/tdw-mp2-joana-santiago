# Travel.ly

Explorador de países feito em React para o Mini Projeto 2 de Tecnologias e Desenvolvimento Web (MCTW, 2026/27).
Permite descobrir cada país e guardar, num passaporte digital, os países que já se visitou.

**Site:** https://tdw-mp2-joana-santiago.vercel.app
**Autora:** Joana Santiago, 119705

## Funcionalidades

- Listagem de países com pesquisa, filtro por região, ordenação e paginação, tudo guardado no URL
- Detalhe de cada país: descrição, dados principais, sítios mais conhecidos perto da capital e países vizinhos
- Página "Sobre" e página 404
- Login com Supabase e área protegida (`/passaporte`) onde se carimbam os países visitados

## Tecnologias

React, Vite, React Router, TanStack Query, CSS Modules, Supabase, Vitest, Prettier, GitHub Actions e Vercel.

## Fontes de dados

- [REST Countries](https://restcountries.com): dados dos países
- [Wikipédia](https://pt.wikipedia.org): descrições, sítios a visitar e fotografias
- [Supabase](https://supabase.com): autenticação e base de dados dos carimbos

## Correr localmente

1. Instalar as dependências:
   ```bash
   npm install
   ```
2. Criar um ficheiro `.env` na raiz com:
   ```
   VITE_RESTCOUNTRIES_KEY=
   VITE_SUPABASE_URL=
   VITE_SUPABASE_KEY=
   ```
3. Arrancar o servidor:
   ```bash
   npm run dev
   ```

## Scripts

| Comando                | O que faz                            |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Servidor de desenvolvimento          |
| `npm run build`        | Build de produção                    |
| `npm run lint`         | ESLint                               |
| `npm run format:check` | Verifica a formatação com o Prettier |
| `npm test`             | Corre os testes com o Vitest         |

## Estrutura

```
src/
├── api/          chamadas às APIs (REST Countries, Wikipédia, Supabase)
├── auth/         contexto e estado da sessão (Context + useReducer)
├── components/   componentes reutilizáveis, cada um com o seu CSS Module
├── constants/    regiões e opções de ordenação
├── hooks/        um hook do TanStack Query por pedido
├── layouts/      layout com o cabeçalho e o rodapé
├── lib/          cliente do Supabase
├── pages/        páginas da aplicação
└── utils/        funções puras (paginação, texto) e respetivos testes
```

## Pipeline

Em cada push, o GitHub Actions corre: `install` → `lint`, `format` e `test` em paralelo → `build` → `deploy` (só na `main`).
O site só é publicado no Vercel se todos os passos passarem.
