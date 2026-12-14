export default function LikeButton({ liked, count, onClick, disabled, title }) {
  return (
    <button
      type="button"
      className={`like-btn ${liked ? 'liked' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={liked}
      title={title}
    >
      <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`} aria-hidden="true" />
      <span>{count} {count === 1 ? 'curtida' : 'curtidas'}</span>
    </button>
  );
}
