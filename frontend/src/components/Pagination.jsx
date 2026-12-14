// page é 0-based (igual ao Spring). Exibe: Anterior 1 2 3 4 … 119 Próxima
function pagesToShow(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i);
  const set = new Set([0, total - 1, current - 1, current, current + 1]);
  if (current < 3) [1, 2, 3].forEach((i) => set.add(i));
  if (current > total - 4) [total - 2, total - 3, total - 4].forEach((i) => set.add(i));
  const sorted = [...set].filter((i) => i >= 0 && i < total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i && p - sorted[i - 1] > 1) out.push(`gap-${p}`);
    out.push(p);
  });
  return out;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;
  const go = (p) => {
    if (p < 0 || p >= totalPages || p === page) return;
    onChange(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <nav className="rt-pagination" aria-label="Paginação">
      <button type="button" className="pg-btn" onClick={() => go(page - 1)} disabled={page === 0}>
        <i className="bi bi-arrow-left" aria-hidden="true" /> Anterior
      </button>
      {pagesToShow(page, totalPages).map((p) =>
        typeof p === 'string' ? (
          <span key={p} className="pg-gap" aria-hidden="true">…</span>
        ) : (
          <button
            key={p}
            type="button"
            className={`pg-btn pg-num ${p === page ? 'active' : ''}`}
            onClick={() => go(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p + 1}
          </button>
        ),
      )}
      <button type="button" className="pg-btn" onClick={() => go(page + 1)} disabled={page >= totalPages - 1}>
        Próxima <i className="bi bi-arrow-right" aria-hidden="true" />
      </button>
    </nav>
  );
}
