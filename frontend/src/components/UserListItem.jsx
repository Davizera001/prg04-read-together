import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import { plural } from '../utils/format';

export default function UserListItem({ user }) {
  return (
    <Link to={`/usuarios/${user.username}`} className="rt-card user-item">
      <Avatar user={user} size={48} />
      <div className="min-w-0">
        <div className="user-item__name">{user.name}</div>
        <div className="text-muted small">@{user.username}</div>
        <div className="text-muted small">{plural(user.reviewsCount, 'avaliação', 'avaliações')}</div>
      </div>
    </Link>
  );
}
