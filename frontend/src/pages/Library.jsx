import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useLibraryToggle from '../hooks/useLibraryToggle';
import { getMyLibrary } from '../services/libraryService';
import { PAGE_SIZE } from '../constants';
import { plural } from '../utils/format';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import { BackButton, Breadcrumbs } from '../components/PageNav';
import { EmptyState, ErrorState, Loading } from '../components/StateViews';

export default function Library() {
  useDocumentTitle('Minha Biblioteca');
  const [page, setPage] = useState(0);

  // API: GET /api/users/me/books?page=&size=12  -> Page<livro> (rota privada)
  const library = useAsync(() => getMyLibrary({ page, size: PAGE_SIZE.library }), [page]);

  // API: DELETE /api/users/me/books/{bookId}
  const { toggle, busyId, error, clearError } = useLibraryToggle(() => {
    if (library.data?.content.length === 1 && page > 0) setPage(page - 1);
    else library.reload();
  });

  const data = library.data;

  return (
    <div className="rt-container page">
      <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Minha Biblioteca' }]} />
      <div className="mb-3"><BackButton to="/">Voltar para o início</BackButton></div>

      <h1 className="page-title">Minha Biblioteca</h1>
      <p className="text-muted mb-4" aria-live="polite">
        {data ? (data.totalElements ? `${plural(data.totalElements, 'livro', 'livros')} na sua coleção` : 'Sua coleção está vazia') : 'Carregando sua biblioteca...'}
      </p>

      {error && <div className="alert alert-danger" role="alert" onClick={clearError}>{error}</div>}
      {library.loading && !data && <Loading label="Carregando sua biblioteca..." />}
      {library.error && !data && <ErrorState error={library.error} onRetry={library.reload} />}

      {data && data.content.length === 0 && (
        <EmptyState
          icon="bi-bookshelf"
          title="Você ainda não adicionou livros"
          action={<Link to="/livros" className="btn btn-gold">Explorar livros</Link>}
        >
          Use o botão de adicionar nos cards do catálogo para montar a sua biblioteca.
        </EmptyState>
      )}

      {data && data.content.length > 0 && (
        <div className={`row g-3 row-cols-1 row-cols-md-2 row-cols-xl-3 row-cols-xxl-4 ${library.loading ? 'is-loading' : ''}`}>
          {data.content.map((b) => (
            <div className="col" key={b.id}>
              <BookCard book={b} mode="remove" onToggleLibrary={toggle} busy={busyId === b.id} />
            </div>
          ))}
        </div>
      )}

      {data && <Pagination page={data.number} totalPages={data.totalPages} onChange={setPage} />}
    </div>
  );
}
