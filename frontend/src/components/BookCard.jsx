import { Link } from 'react-router-dom';
import BookCover from './BookCover';
import StarRating from './StarRating';
import { plural } from '../utils/format';

function Rating({ book }) {
  if (!book.reviewsCount) return <span className="text-muted small">Sem avaliações ainda</span>;
  return (
    <>
      <span className="d-flex align-items-center gap-2">
        <StarRating value={book.averageRating} size=".95rem" />
        <span className="rating-num">{book.averageRating.toFixed(1)}</span>
      </span>
      <span className="text-muted small">{plural(book.reviewsCount, 'avaliação', 'avaliações')}</span>
    </>
  );
}

/**
 * variant="default"  -> card horizontal do catálogo e da biblioteca
 * variant="featured" -> card da página Início, com botão "Adicionar à Biblioteca"
 * mode="remove"      -> o ícone vira "remover" (usado em Minha Biblioteca)
 */
export default function BookCard({ book, onToggleLibrary, busy = false, variant = 'default', mode = 'toggle' }) {
  const to = `/livros/${book.id}`;

  const info = (
    <div className="book-card__body">
      <h3 className="book-card__title"><Link to={to}>{book.title}</Link></h3>
      <p className="book-card__author">{book.author}</p>
      <Rating book={book} />
    </div>
  );

  if (variant === 'featured') {
    return (
      <article className="rt-card book-card book-card--featured">
        <div className="d-flex gap-3">
          <Link to={to} className="flex-shrink-0" tabIndex={-1} aria-hidden="true">
            <BookCover book={book} className="book-card__cover book-card__cover--sm" />
          </Link>
          {info}
        </div>
        <button type="button" className="btn btn-ghost w-100" onClick={() => onToggleLibrary(book)} disabled={busy}>
          <i className={`bi ${book.inLibrary ? 'bi-check2' : 'bi-plus-lg'} me-2`} aria-hidden="true" />
          {book.inLibrary ? 'Na sua biblioteca' : 'Adicionar à Biblioteca'}
        </button>
      </article>
    );
  }

  const removing = mode === 'remove';
  const icon = removing ? 'bi-trash3' : book.inLibrary ? 'bi-journal-check' : 'bi-journal-plus';
  const label = book.inLibrary ? 'Remover da biblioteca' : 'Adicionar à biblioteca';

  return (
    <article className="rt-card book-card">
      <Link to={to} className="flex-shrink-0" tabIndex={-1} aria-hidden="true">
        <BookCover book={book} className="book-card__cover" />
      </Link>
      <div className="d-flex flex-column flex-grow-1 min-w-0">
        {info}
        <div className="book-card__footer">
          {book.inLibrary && !removing ? <span className="status-badge">Na biblioteca</span> : <span />}
          <button
            type="button"
            className={`icon-btn ${book.inLibrary ? 'is-active' : ''} ${removing ? 'is-danger' : ''}`}
            onClick={() => onToggleLibrary(book)}
            disabled={busy}
            aria-label={`${label}: ${book.title}`}
            title={label}
          >
            <i className={`bi ${icon}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
