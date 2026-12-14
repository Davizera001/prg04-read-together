import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useLibraryToggle from '../hooks/useLibraryToggle';
import { getBooks } from '../services/bookService';
import { getUsers } from '../services/userService';
import { CATEGORIES, PAGE_SIZE, SORT_OPTIONS } from '../constants';
import { formatNumber } from '../utils/format';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import UserListItem from '../components/UserListItem';
import { BackButton, Breadcrumbs } from '../components/PageNav';
import { EmptyState, ErrorState, Loading } from '../components/StateViews';

const DEFAULT_SORT = SORT_OPTIONS[0].value;

export default function Books() {
  useDocumentTitle('Explorar Livros');
  const [params, setParams] = useSearchParams();

  // Filtros ficam na URL (/livros?search=&category=&sort=&page=) — dá para compartilhar e usar "voltar".
  const search = params.get('search') || '';
  const category = params.get('category') || 'Todos';
  const sort = params.get('sort') || DEFAULT_SORT;
  const page = Math.max(0, (parseInt(params.get('page'), 10) || 1) - 1);

  const [input, setInput] = useState(search);
  useEffect(() => setInput(search), [search]);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => {
      const isDefault = (k === 'category' && v === 'Todos') || (k === 'sort' && v === DEFAULT_SORT) || (k === 'page' && Number(v) <= 1);
      if (v === null || v === '' || isDefault) next.delete(k);
      else next.set(k, v);
    });
    setParams(next);
  };

  // Busca com pequeno atraso enquanto o usuário digita
  useEffect(() => {
    if (input === search) return undefined;
    const t = setTimeout(() => update({ search: input.trim(), page: null }), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input]);

  // API: GET /api/books?search=&category=&sort=&page=&size=12  -> Page<livro>
  const books = useAsync(
    () => getBooks({ page, size: PAGE_SIZE.books, search, category: category === 'Todos' ? '' : category, sort }),
    [page, search, category, sort],
  );
  // API: GET /api/users?search=&page=0&size=6  -> leitores que combinam com a busca
  const readers = useAsync(() => (search ? getUsers({ search, page: 0, size: 6 }) : Promise.resolve(null)), [search]);

  const { toggle, busyId, error, clearError } = useLibraryToggle((id, value) =>
    books.setData((d) => d && { ...d, content: d.content.map((b) => (b.id === id ? { ...b, inLibrary: value } : b)) }),
  );

  const data = books.data;
  const from = data && data.totalElements ? data.number * data.size + 1 : 0;
  const to = data ? Math.min((data.number + 1) * data.size, data.totalElements) : 0;

  return (
    <div className="rt-container page">
      <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Explorar Livros' }]} />
      <div className="mb-3"><BackButton to="/">Voltar para o início</BackButton></div>

      <h1 className="page-title">Catálogo de Livros</h1>
      <p className="text-muted mb-4" aria-live="polite">
        {data ? (data.totalElements ? `Mostrando ${from}-${to} de ${formatNumber(data.totalElements)} livros` : 'Nenhum livro encontrado') : 'Carregando catálogo...'}
      </p>

      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div className="rt-search rt-search--wide flex-grow-1">
          <i className="bi bi-search" aria-hidden="true" />
          <input
            type="search"
            className="form-control"
            placeholder="Buscar por título, autor, ISBN..."
            aria-label="Buscar livros por título, autor ou ISBN"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="sort" className="text-muted mb-0">Ordenar por:</label>
          <select id="sort" className="form-select w-auto" value={sort} onChange={(e) => update({ sort: e.target.value, page: null })}>
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <div className="chips mb-4" role="group" aria-label="Filtrar por categoria">
        {['Todos', ...CATEGORIES].map((c) => (
          <button key={c} type="button" className={`chip ${category === c ? 'active' : ''}`} aria-pressed={category === c} onClick={() => update({ category: c, page: null })}>
            {c}
          </button>
        ))}
      </div>

      {search && readers.data && readers.data.content.length > 0 && (
        <section className="mb-4" aria-labelledby="leitores">
          <h2 id="leitores" className="h5 mb-3">Leitores encontrados</h2>
          <div className="row g-3 row-cols-1 row-cols-md-2 row-cols-xl-3">
            {readers.data.content.map((u) => <div className="col" key={u.id}><UserListItem user={u} /></div>)}
          </div>
        </section>
      )}

      {error && <div className="alert alert-danger" role="alert" onClick={clearError}>{error}</div>}
      {books.loading && !data && <Loading label="Carregando livros..." />}
      {books.error && <ErrorState error={books.error} onRetry={books.reload} />}

      {data && data.content.length === 0 && (
        <EmptyState
          icon="bi-search"
          title="Nenhum livro encontrado"
          action={<Link to="/livros" className="btn btn-gold">Limpar filtros</Link>}
        >
          Tente buscar por outro título, autor ou categoria.
        </EmptyState>
      )}

      {data && data.content.length > 0 && (
        <div className={`row g-3 row-cols-1 row-cols-md-2 row-cols-xl-3 row-cols-xxl-4 ${books.loading ? 'is-loading' : ''}`}>
          {data.content.map((b) => (
            <div className="col" key={b.id}>
              <BookCard book={b} onToggleLibrary={toggle} busy={busyId === b.id} />
            </div>
          ))}
        </div>
      )}

      {data && <Pagination page={data.number} totalPages={data.totalPages} onChange={(p) => update({ page: p + 1 })} />}
    </div>
  );
}
