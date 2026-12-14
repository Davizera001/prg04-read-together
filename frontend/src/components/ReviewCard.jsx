import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import StarRating from './StarRating';
import LikeButton from './LikeButton';
import { memberSince } from '../utils/format';

// Avaliação exibida na página do livro. O nome do autor leva ao perfil dele.
export default function ReviewCard({ review, isOwn, onToggleLike }) {
  const { user } = review;
  return (
    <article className="rt-card review-card">
      <div className="d-flex align-items-start gap-3">
        <Avatar user={user} size={46} />
        <div className="flex-grow-1 min-w-0">
          <div className="d-flex flex-wrap justify-content-between gap-2">
            <div>
              <Link to={`/usuarios/${user.username}`} className="review-card__name">{user.name}</Link>
              <span className="text-muted small ms-2">(Membro desde {memberSince(user.createdAt)})</span>
              {isOwn && <span className="status-badge ms-2">Sua avaliação</span>}
            </div>
            <StarRating value={review.rating} />
          </div>
          {review.comment && <p className="review-card__text">{review.comment}</p>}
          <LikeButton
            liked={review.likedByCurrentUser}
            count={review.likesCount}
            onClick={() => onToggleLike(review)}
            disabled={isOwn}
            title={isOwn ? 'Você não pode curtir a sua própria avaliação' : 'Curtir avaliação'}
          />
        </div>
      </div>
    </article>
  );
}
