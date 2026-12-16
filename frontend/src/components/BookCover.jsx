import { DEFAULT_COVER } from '../constants';

export default function BookCover({ book, className = '', ...rest }) {
  return (
    <img
      src={book?.coverUrl || DEFAULT_COVER}
      alt={`Capa de ${book?.title || 'livro'}`}
      className={className}
      loading="lazy"
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth <= 1 && !e.currentTarget.src.endsWith(DEFAULT_COVER)) {
          e.currentTarget.src = DEFAULT_COVER;
        }
      }}
      onError={(e) => {
        if (!e.currentTarget.src.endsWith(DEFAULT_COVER)) e.currentTarget.src = DEFAULT_COVER;
      }}
      {...rest}
    />
  );
}