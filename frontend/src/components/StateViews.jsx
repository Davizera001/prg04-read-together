import { getErrorMessage } from '../services/api';

export function Loading({ label = 'Carregando...' }) {
  return (
    <div className="state-view" role="status">
      <div className="spinner-border text-warning" aria-hidden="true" />
      <p className="mt-3 mb-0 text-muted">{label}</p>
    </div>
  );
}

export function EmptyState({ icon = 'bi-journal-x', title, children, action }) {
  return (
    <div className="state-view">
      <i className={`bi ${icon} state-view__icon`} aria-hidden="true" />
      <h3 className="h5 mb-2">{title}</h3>
      {children && <p className="text-muted mb-3">{children}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="state-view" role="alert">
      <i className="bi bi-exclamation-triangle state-view__icon text-danger" aria-hidden="true" />
      <h3 className="h5 mb-2">Não foi possível carregar</h3>
      <p className="text-muted mb-3">{getErrorMessage(error)}</p>
      {onRetry && (
        <button type="button" className="btn btn-ghost" onClick={onRetry}>
          <i className="bi bi-arrow-clockwise me-2" aria-hidden="true" />Tentar novamente
        </button>
      )}
    </div>
  );
}
