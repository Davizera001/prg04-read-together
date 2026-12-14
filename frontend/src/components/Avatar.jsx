// Como o projeto não tem upload de imagens, o avatar padrão são as iniciais do nome.
const hash = (s = '') => [...s].reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) >>> 0, 7);

function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return ((parts[0][0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export default function Avatar({ user, size = 40, className = '' }) {
  const name = user?.name || user?.username || '';
  const style = { width: size, height: size, fontSize: size * 0.38 };
  if (user?.avatarUrl) {
    return <img src={user.avatarUrl} alt={name} className={`rt-avatar ${className}`} style={style} />;
  }
  const hue = hash(user?.username || name) % 360;
  return (
    <span className={`rt-avatar ${className}`} style={{ ...style, background: `hsl(${hue} 36% 32%)` }} aria-hidden="true">
      {initials(name)}
    </span>
  );
}
