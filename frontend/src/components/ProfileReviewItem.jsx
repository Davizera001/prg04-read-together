import { Link } from 'react-router-dom';
import BookCover from './BookCover';
import StarRating from './StarRating';
import { formatDate } from '../utils/format';

// Avaliação na página de perfil. Editar/Excluir só aparecem para o dono (o backend também deve validar).
export default function ProfileReviewItem({ review, isOwner, onEdit, onDelete }) {
  return (
    <article className="rt-card review-item">
      <Link to={`/livros/${review.book.id}`} className="flex-shrink-0" tabIndex={-1} aria-hidden="true">
        <BookCover book={review.book} className="review-item__cover" />
      </Link>
      <div className="flex-grow-1 min-w-0">
        <h3 className="review-item__title"><Link to={`/livros/${review.book.id}`}>{review.book.title}</Link></h3>
        <p className="review-item__author">{review.book.author}</p>
        <StarRating value={review.rating} size=".95rem" />
        {review.comment && <p className="review-item__text">{review.comment}</p>}
        <small className="text-muted">
          Avaliado em {formatDate(review.createdAt)}
          {review.updatedAt && review.updatedAt !== review.createdAt && ' (editado)'}
        </small>
      </div>
      {isOwner && (
        <div className="review-item__actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onEdit(review)}>
            <i className="bi bi-pencil me-2" aria-hidden="true" />Editar
          </button>
          <button type="button" className="btn btn-ghost btn-sm btn-ghost-danger" onClick={() => onDelete(review)}>
            <i className="bi bi-trash3 me-2" aria-hidden="true" />Excluir
          </button>
        </div>
      )}
    </article>
  );
}
