import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import StarRating from './StarRating';

// Card de "Atividade recente da comunidade" (página Início).
export default function ActivityCard({ review }) {
  return (
    <article className="rt-card activity-card">
      <div className="d-flex align-items-center gap-3 mb-2">
        <Avatar user={review.user} size={44} />
        <div className="min-w-0">
          <p className="mb-1 activity-card__line">
            <Link to={`/usuarios/${review.user.username}`} className="fw-semibold text-body">{review.user.name}</Link>
            <span className="text-muted"> avaliou </span>
            <Link to={`/livros/${review.book.id}`} className="fw-semibold text-body">{review.book.title}</Link>
          </p>
          <StarRating value={review.rating} size=".9rem" />
        </div>
      </div>
      {review.comment && <p className="activity-card__text">{review.comment}</p>}
      <span className="activity-card__likes">
        <i className="bi bi-heart-fill" aria-hidden="true" /> {review.likesCount} {review.likesCount === 1 ? 'curtida' : 'curtidas'}
      </span>
    </article>
  );
}
