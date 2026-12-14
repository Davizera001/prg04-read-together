import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useLibraryToggle from '../hooks/useLibraryToggle';
import { getBooks, getSiteStats } from '../services/bookService';
import { getRecentReviews } from '../services/reviewService';
import BookCard from '../components/BookCard';
import ActivityCard from '../components/ActivityCard';
import { ErrorState, Loading } from '../components/StateViews';
import { formatNumber } from '../utils/format';

function HeroIllustration() {
  return (
    <svg viewBox="0 0 320 210" className="hero__art" role="img" aria-label="Livro aberto">
      <path d="M18 150 L160 176 L302 150 L302 172 L160 198 L18 172Z" fill="#2b2f39" />
      <path d="M28 38 Q94 22 160 48 L160 170 Q94 146 28 160Z" fill="#f6d9a6" />
      <path d="M292 38 Q226 22 160 48 L160 170 Q226 146 292 160Z" fill="#f2c57c" />
      <g stroke="#d9a35a" strokeWidth="3" strokeLinecap="round" opacity=".7">
        <path d="M48 66 Q84 58 134 78" /><path d="M48 88 Q84 80 134 100" /><path d="M48 110 Q84 102 134 122" />
      </g>
      <circle cx="232" cy="74" r="12" fill="#2b2f39" />
      <path d="M212 138 Q214 96 236 92 Q256 96 258 138Z" fill="#2b2f39" />
    </svg>
  );
}

export default function Home() {
  useDocumentTitle('Início');
  const { isAuthenticated } = useAuth();

  // API: GET /api/books?page=0&size=8  -> livros recentes (Page<livro>). Mock: mocks/mockApi.js
  const books = useAsync(() => getBooks({ page: 0, size: 8, sort: 'createdAt,desc' }), [isAuthenticated]);
  // API: GET /api/reviews?page=0&size=5  -> avaliações recentes (Page<avaliação>)
  const reviews = useAsync(() => getRecentReviews({ page: 0, size: 5 }), []);
  // API sugerida: GET /api/stats -> { books, readers, reviews }
  const stats = useAsync(() => getSiteStats(), []);

  const { toggle, busyId, error, clearError } = useLibraryToggle((id, value) =>
    books.setData((d) => d && { ...d, content: d.content.map((b) => (b.id === id ? { ...b, inLibrary: value } : b)) }),
  );

  return (
    <div className="rt-container page">
      <section className="hero">
        <div className="hero__text">
          <h1>Seu diário de leitura e comunidade literária.</h1>
          <p>Consulte o catálogo, monte sua biblioteca pessoal, registre avaliações e conecte-se com outros leitores.</p>
          {stats.data && (
            <p className="hero__stats">
              <i className="bi bi-journal-text" aria-hidden="true" />
              {formatNumber(stats.data.books)} Livros • {formatNumber(stats.data.readers)} Leitores • {formatNumber(stats.data.reviews)} Avaliações
            </p>
          )}
        </div>
        <HeroIllustration />
        <span className="ribbon ribbon--right" aria-hidden="true" />
      </section>

      <section className="mt-5" aria-labelledby="destaques">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h2 id="destaques" className="section-title mb-0"><i className="bi bi-bookmark" aria-hidden="true" />Livros em Destaque</h2>
          <Link to="/livros" className="rt-link small">Ver catálogo completo</Link>
        </div>
        {error && <div className="alert alert-danger" role="alert" onClick={clearError}>{error}</div>}
        {books.loading && !books.data && <Loading label="Carregando livros..." />}
        {books.error && <ErrorState error={books.error} onRetry={books.reload} />}
        {books.data && (
          <div className="row g-3 row-cols-1 row-cols-md-2 row-cols-xl-4">
            {books.data.content.map((b) => (
              <div className="col" key={b.id}>
                <BookCard book={b} variant="featured" onToggleLibrary={toggle} busy={busyId === b.id} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-5" aria-labelledby="atividade">
        <h2 id="atividade" className="section-title"><i className="bi bi-chat-dots" aria-hidden="true" />Atividade Recente da Comunidade</h2>
        {reviews.loading && !reviews.data && <Loading label="Carregando atividade..." />}
        {reviews.error && <ErrorState error={reviews.error} onRetry={reviews.reload} />}
        {reviews.data && (
          <div className="row g-3 row-cols-1 row-cols-lg-2 row-cols-xxl-3">
            {reviews.data.content.map((r) => <div className="col" key={r.id}><ActivityCard review={r} /></div>)}
          </div>
        )}
      </section>
    </div>
  );
}
