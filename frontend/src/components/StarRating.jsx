import { useState } from 'react';

/** Estrelas somente de leitura (aceita meias estrelas: 4.5). */
export default function StarRating({ value = 0, size = '1rem', className = '' }) {
  return (
    <span className={`stars ${className}`} style={{ fontSize: size }} role="img" aria-label={`Nota ${value} de 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const icon = value >= i - 0.25 ? 'bi-star-fill' : value >= i - 0.75 ? 'bi-star-half' : 'bi-star';
        return <i key={i} className={`bi ${icon}`} aria-hidden="true" />;
      })}
    </span>
  );
}

/** Estrelas clicáveis para o usuário escolher a nota (1 a 5). */
export function StarRatingInput({ value = 0, onChange, size = '1.7rem', disabled = false }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <span className="stars stars-input" style={{ fontSize: size }} onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Sua nota">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          className="star-btn"
          role="radio"
          aria-checked={value === i}
          aria-label={`${i} ${i === 1 ? 'estrela' : 'estrelas'}`}
          disabled={disabled}
          onMouseEnter={() => setHover(i)}
          onClick={() => onChange(i)}
        >
          <i className={`bi ${i <= shown ? 'bi-star-fill' : 'bi-star'}`} aria-hidden="true" />
        </button>
      ))}
    </span>
  );
}
