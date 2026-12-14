import { Link } from 'react-router-dom';
import Logo from './Logo';
import LogoMark from './LogoMark';

// Moldura das telas de login e cadastro: cabeçalho simples + cartão centralizado.
export default function AuthShell({ back, action, size = 'md', children }) {
  return (
    <>
      <header className="auth-header">
        <div className="rt-container d-flex align-items-center justify-content-between gap-3">
          <Logo />
          <div className="d-flex align-items-center gap-3">
            <Link to="/livros" className="auth-back d-none d-md-inline-flex">
              <i className="bi bi-book" aria-hidden="true" /> Explorar Livros
            </Link>
            <Link to={back.to} className="auth-back d-none d-sm-inline-flex">
              <i className="bi bi-arrow-left" aria-hidden="true" /> {back.label}
            </Link>
            <Link to={action.to} className="btn btn-ghost">{action.label}</Link>
          </div>
        </div>
      </header>
      <main className="auth-wrap">
        <section className={`auth-card auth-card--${size}`}>
          <LogoMark className="auth-emblem" size={100} />
          {children}
        </section>
      </main>
    </>
  );
}
