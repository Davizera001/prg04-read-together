import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useLibraryToggle from '../hooks/useLibraryToggle';
import { createBook, getBooks } from '../services/bookService';
import { getUsers } from '../services/userService';
import { getErrorMessage } from '../services/api';
import { CATEGORIES, PAGE_SIZE, SORT_OPTIONS } from '../constants';
import { formatNumber } from '../utils/format';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import UserListItem from '../components/UserListItem';
import { BackButton, Breadcrumbs } from '../components/PageNav';
import { EmptyState, ErrorState, Loading } from '../components/StateViews';

const DEFAULT_SORT = SORT_OPTIONS[0].value;
const ADMIN_USERNAME = 'davichan';
const ADMIN_EMAIL = '20242ireads0015@ifba.edu.br';

export default function Books() {
  useDocumentTitle('Explorar Livros');
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const [showAddModal, setShowAddModal] = useState(false);

  const isAdmin = !!user && (
    user.username?.toLowerCase() === ADMIN_USERNAME ||
    user.email?.toLowerCase() === ADMIN_EMAIL
  );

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

  useEffect(() => {
    if (input === search) return undefined;
    const t = setTimeout(() => update({ search: input.trim(), page: null }), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input]);

  const books = useAsync(
    () => getBooks({ page, size: PAGE_SIZE.books, search, category: category === 'Todos' ? '' : category, sort }),
    [page, search, category, sort],
  );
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
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <BackButton to="/">Voltar para o início</BackButton>
        {isAdmin && (
          <button type="button" className="btn btn-gold btn-sm" onClick={() => setShowAddModal(true)}>
            <i className="bi bi-plus-lg me-2" aria-hidden="true" />Novo Livro
          </button>
        )}
      </div>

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

      {isAdmin && showAddModal && (
        <AddBookModal
          onClose={() => setShowAddModal(false)}
          onCreated={() => {
            setShowAddModal(false);
            books.reload();
          }}
        />
      )}
    </div>
  );
}

function AddBookModal({ onClose, onCreated }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [year, setYear] = useState('');
  const [pages, setPages] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCats, setSelectedCats] = useState(['Ficção']);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const toggleCat = (cat) => {
    setSelectedCats((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !author.trim()) {
      setError('Informe pelo menos o título e o autor do livro.');
      return;
    }
    setSaving(true);
    try {
      await createBook({
        title: title.trim(),
        author: author.trim(),
        isbn: isbn.trim() || null,
        year: year ? Number(year) : null,
        pages: pages ? Number(pages) : null,
        coverUrl: coverUrl.trim() || null,
        description: description.trim() || null,
        categories: selectedCats,
      });
      onCreated();
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <div className="modal d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.75)' }} onClick={onClose}>
      <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <form className="modal-content rt-card border-secondary" onSubmit={submit}>
          <div className="modal-header border-secondary">
            <h5 className="modal-title"><i className="bi bi-journal-plus me-2 text-warning" />Cadastrar Novo Livro</h5>
            <button type="button" className="btn-close btn-close-white" aria-label="Fechar" onClick={onClose} />
          </div>
          <div className="modal-body">
            <div className="row g-3">
              <div className="col-md-7">
                <label className="form-label">Título *</label>
                <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Ex: O Hobbit" />
              </div>
              <div className="col-md-5">
                <label className="form-label">Autor *</label>
                <input className="form-control" value={author} onChange={(e) => setAuthor(e.target.value)} required placeholder="Ex: J.R.R. Tolkien" />
              </div>
              <div className="col-md-4">
                <label className="form-label">ISBN</label>
                <input className="form-control" value={isbn} onChange={(e) => setIsbn(e.target.value)} placeholder="9788595084742" />
              </div>
              <div className="col-md-4">
                <label className="form-label">Ano de publicação</label>
                <input type="number" className="form-control" value={year} onChange={(e) => setYear(e.target.value)} placeholder="1937" />
              </div>
              <div className="col-md-4">
                <label className="form-label">Páginas</label>
                <input type="number" className="form-control" value={pages} onChange={(e) => setPages(e.target.value)} placeholder="336" />
              </div>
              <div className="col-12">
                <label className="form-label">URL ou caminho da capa</label>
                <input className="form-control" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="/images/capas/o-hobbit.jpg ou https://..." />
              </div>
              <div className="col-12">
                <label className="form-label d-block">Categorias</label>
                <div className="chips">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`chip ${selectedCats.includes(c) ? 'active' : ''}`}
                      onClick={() => toggleCat(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-12">
                <label className="form-label">Sinopse</label>
                <textarea className="form-control" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Resumo da obra..." />
              </div>
            </div>
            {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}
          </div>
          <div className="modal-footer border-secondary">
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-gold btn-sm" disabled={saving}>
              {saving ? 'Salvando...' : 'Cadastrar Livro'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}