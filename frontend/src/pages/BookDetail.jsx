import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useLibraryToggle from '../hooks/useLibraryToggle';
import { getBookById } from '../services/bookService';
import { getBookReviews, likeReview, unlikeReview } from '../services/reviewService';
import { getErrorMessage } from '../services/api';
import { PAGE_SIZE } from '../constants';
import { formatNumber, plural } from '../utils/format';
import BookCover from '../components/BookCover';
import StarRating from '../components/StarRating';
import ReviewForm from '../components/ReviewForm';
import ReviewCard from '../components/ReviewCard';
import Pagination from '../components/Pagination';
import { BackButton, Breadcrumbs } from '../components/PageNav';
import { EmptyState, ErrorState, Loading } from '../components/StateViews';

export default function BookDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [rPage, setRPage] = useState(0);
  const [likeError, setLikeError] = useState('');

  // API: GET /api/books/{id}  -> detalhes do livro (+ averageRating, reviewsCount, readersCount, inLibrary, userReview)
  const book = useAsync(() => getBookById(id), [id, user?.id]);
  // API: GET /api/books/{id}/reviews?page=&size=5  -> Page<avaliação>
  const reviews = useAsync(() => getBookReviews(id, { page: rPage, size: PAGE_SIZE.reviews }), [id, rPage, user?.id]);

  useEffect(() => setRPage(0), [id]);
  useDocumentTitle(book.data?.title || 'Livro');

  // API: PUT /api/users/me/books/{bookId}  |  DELETE /api/users/me/books/{bookId}
  const { toggle, busyId, error, clearError } = useLibraryToggle((_, value) =>
    book.setData((b) => b && { ...b, inLibrary: value, readersCount: b.readersCount + (value ? 1 : -1) }),
  );

  const patchReview = (reviewId, patch) =>
    reviews.setData((d) => d && { ...d, content: d.content.map((r) => (r.id === reviewId ? { ...r, ...patch } : r)) });

  // API: POST /api/reviews/{reviewId}/likes  |  DELETE /api/reviews/{reviewId}/likes
  const toggleLike = async (review) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location.pathname, notice: 'Entre na sua conta para curtir avaliações.' } });
      return;
    }
    setLikeError('');
    const liked = review.likedByCurrentUser;
    patchReview(review.id, { likedByCurrentUser: !liked, likesCount: review.likesCount + (liked ? -1 : 1) });
    try {
      if (liked) await unlikeReview(review.id);
      else await likeReview(review.id);
    } catch (err) {
      patchReview(review.id, { likedByCurrentUser: liked, likesCount: review.likesCount });
      setLikeError(getErrorMessage(err));
    }
  };

  const refreshAfterReview = () => {
    book.reload();
    if (rPage === 0) reviews.reload();
    else setRPage(0);
  };

  if (book.loading && !book.data) return <div className="rt-container page"><Loading label="Carregando livro..." /></div>;
  if (book.error && !book.data) {
    return (
      <div className="rt-container page">
        <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Livros', to: '/livros' }, { label: 'Livro' }]} />
        <ErrorState error={book.error} onRetry={book.reload} />
      </div>
    );
  }

  const b = book.data;
  const meta = [b.year, b.pages && `${b.pages} páginas`, b.isbn && `ISBN ${b.isbn}`].filter(Boolean);

  return (
    <div className="book-page">
      <div className="book-bg" style={{ backgroundImage: `url("${b.coverUrl}")` }} aria-hidden="true" />
      <div className="rt-container rt-container--md page position-relative">
        <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Livros', to: '/livros' }, { label: b.title }]} />
        <div className="mb-4"><BackButton to="/livros">Voltar para Explorar Livros</BackButton></div>

        <div className="book-layout">
          <aside>
            <div className="cover-wrap">
              <BookCover book={b} className="book-cover-lg" />
              <span className="ribbon ribbon--red" aria-hidden="true" />
            </div>
            <button
              type="button"
              className={`btn w-100 mt-3 ${b.inLibrary ? 'btn-ghost' : 'btn-gold'}`}
              onClick={() => toggle(b)}
              disabled={busyId === b.id}
            >
              <i className={`bi ${b.inLibrary ? 'bi-journal-minus' : 'bi-book'} me-2`} aria-hidden="true" />
              {b.inLibrary ? 'Remover da Biblioteca' : 'Adicionar à Biblioteca'}
            </button>
            <p className="text-center text-muted small mt-2 mb-0">
              {b.readersCount === 0 ? 'Ainda não está em nenhuma biblioteca' : `Na biblioteca de ${plural(b.readersCount, 'leitor', 'leitores')}`}
            </p>
          </aside>

          <div className="min-w-0">
            <h1 className="book-title">{b.title}</h1>
            <p className="book-author">{b.author}</p>
            {meta.length > 0 && <p className="text-muted">{meta.join(' • ')}</p>}
            <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
              {b.reviewsCount > 0 ? (
                <>
                  <strong className="rating-big">{b.averageRating.toFixed(1)}</strong>
                  <StarRating value={b.averageRating} size="1.1rem" />
                  <span className="text-muted">({plural(b.reviewsCount, 'avaliação', 'avaliações')})</span>
                </>
              ) : (
                <span className="text-muted">Sem avaliações ainda</span>
              )}
            </div>
            {b.description && <p className="book-description">{b.description}</p>}

            {error && <div className="alert alert-danger" role="alert" onClick={clearError}>{error}</div>}

            <ReviewForm book={b} onSaved={refreshAfterReview} />

            <section aria-labelledby="avaliacoes">
              <h2 id="avaliacoes" className="h4 mb-3">Avaliações dos Leitores ({formatNumber(b.reviewsCount)})</h2>
              {likeError && <div className="alert alert-danger" role="alert">{likeError}</div>}
              {reviews.loading && !reviews.data && <Loading label="Carregando avaliações..." />}
              {reviews.error && <ErrorState error={reviews.error} onRetry={reviews.reload} />}
              {reviews.data && reviews.data.content.length === 0 && (
                <EmptyState icon="bi-chat-square-text" title="Ainda não há avaliações">Seja a primeira pessoa a avaliar este livro.</EmptyState>
              )}
              {reviews.data && reviews.data.content.length > 0 && (
                <div className={`d-grid gap-3 ${reviews.loading ? 'is-loading' : ''}`}>
                  {reviews.data.content.map((r) => (
                    <ReviewCard key={r.id} review={r} isOwn={user?.id === r.user.id} onToggleLike={toggleLike} />
                  ))}
                </div>
              )}
              {reviews.data && <Pagination page={reviews.data.number} totalPages={reviews.data.totalPages} onChange={setRPage} />}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
