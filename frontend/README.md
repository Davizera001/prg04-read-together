# ReadTogether — Frontend

React + Vite + Bootstrap 5 + React Router. Por padrão usa **dados simulados** (`src/mocks/`).

## Como rodar
```bash
npm install
npm run dev      # abre http://localhost:5173
```
Login de teste: `lucas@email.com` / `123456` (ou crie uma conta em /cadastro).

## Trocar as capas
Todas as capas apontam para `/images/capas/capa-padrao.svg` (`DEFAULT_COVER` em `src/constants.js`).
Para cada livro, edite `coverUrl` em `src/mocks/books.js` (há um comentário "TROCAR POR" em cada um)
e coloque a imagem em `public/images/capas/`.

## Ligar ao backend
1. Copie `.env.example` para `.env` e defina `VITE_USE_MOCKS=false` e `VITE_API_URL`.
2. Páginas e componentes só falam com `src/services/`; cada função tem o endpoint documentado.
3. Para resetar os dados simulados: `localStorage.clear()` no console do navegador e recarregue.

## Estrutura
`src/pages` (telas) · `src/components` · `src/services` (HTTP) · `src/mocks` (dados falsos) ·
`src/context` (login) · `src/hooks` · `src/styles/theme.css`
