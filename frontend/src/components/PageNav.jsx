import { Link } from 'react-router-dom';

export function Breadcrumbs({ items, className = '' }) {
  return (
    <nav aria-label="Você está em" className={`rt-crumbs ${className}`}>
      {items.map((item, i) => (
        <span key={item.label} className="d-inline-flex align-items-center">
          {i > 0 && <i className="bi bi-chevron-right mx-2" aria-hidden="true" />}
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function BackButton({ to, children }) {
  return (
    <Link to={to} className="btn btn-ghost btn-sm d-inline-flex align-items-center gap-2">
      <i className="bi bi-arrow-left" aria-hidden="true" />
      {children}
    </Link>
  );
}
