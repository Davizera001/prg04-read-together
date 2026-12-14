// Marca do ReadTogether: livro aberto com a fitinha (marcador) sobre ele.
export default function LogoMark({ size = 36, className = '' }) {
  return (
    <svg className={`logo-mark ${className}`} width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M24 17C18.5 13.2 10.5 12.6 5 14.6V38.6C10.5 36.6 18.5 37.2 24 41C29.5 37.2 37.5 36.6 43 38.6V14.6C37.5 12.6 29.5 13.2 24 17Z"
        stroke="currentColor" strokeWidth="3" strokeLinejoin="round"
      />
      <path d="M24 17V41" stroke="currentColor" strokeWidth="3" />
      {/* fitinha na frente do livro; o contorno na cor do fundo a separa das linhas do livro */}
      <path d="M28.5 0H38.5V27.5L33.5 23L28.5 27.5Z" fill="currentColor" stroke="var(--logo-gap, var(--rt-surface))" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
