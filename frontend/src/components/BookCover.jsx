import { DEFAULT_COVER } from '../constants';

// Usa book.coverUrl; se faltar ou der erro ao carregar, cai na capa padrão.
export default function BookCover({ book, className = '', ...rest }) {
  return (
    <img
      src={book?.coverUrl || DEFAULT_COVER}
      alt={`Capa de ${book?.title || 'livro'}`}
      className={className}
      loading="lazy"
      onError={(e) => {
        if (!e.currentTarget.src.endsWith(DEFAULT_COVER)) e.currentTarget.src = DEFAULT_COVER;
      }}
      {...rest}
    />
  );
}
