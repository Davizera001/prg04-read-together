// URL padrão usada em TODOS os livros enquanto as capas reais não são adicionadas.
// Depois, basta trocar o campo `coverUrl` de cada livro em src/mocks/books.js
// (ex.: '/images/capas/dom-casmurro.jpg') e colocar o arquivo em public/images/capas/.
export const DEFAULT_COVER = '/images/capas/capa-padrao.svg';

export const CATEGORIES = ['Ficção', 'Não-Ficção', 'Clássicos', 'Filosofia', 'Sci-Fi', 'Poesia', 'Biografias'];

export const SORT_OPTIONS = [
  { value: 'averageRating,desc', label: 'Mais avaliados' },
  { value: 'createdAt,desc', label: 'Mais recentes' },
  { value: 'title,asc', label: 'Título (A–Z)' },
];

export const PAGE_SIZE = {
  books: 12,
  library: 12,
  reviews: 5,
  following: 8,
};
