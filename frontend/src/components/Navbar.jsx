import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Dropdown, Nav, Navbar } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import Avatar from './Avatar';

const LINKS = [
  { to: '/', label: 'Início', icon: 'bi-house-door', end: true },
  { to: '/livros', label: 'Explorar Livros', icon: 'bi-book' },
  { to: '/biblioteca', label: 'Minha Biblioteca', icon: 'bi-bookshelf' },
  { to: '/perfil', label: 'Meu Perfil', icon: 'bi-person' },
];

export default function AppNavbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);
  const [term, setTerm] = useState('');

  useEffect(() => setExpanded(false), [location.pathname]);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = term.trim();
    navigate(q ? `/livros?search=${encodeURIComponent(q)}` : '/livros');
    setExpanded(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar expand="lg" expanded={expanded} onToggle={setExpanded} sticky="top" className="rt-navbar" variant="dark">
      <div className="rt-container d-flex flex-wrap align-items-center">
        <Logo />
        <Navbar.Toggle aria-controls="main-nav" className="ms-auto" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto ms-lg-3">
            {LINKS.map((l) => (
              <Nav.Link key={l.to} as={NavLink} to={l.to} end={l.end}>
                <i className={`bi ${l.icon} me-2`} aria-hidden="true" />
                {l.label}
              </Nav.Link>
            ))}
          </Nav>

          <form className="rt-search my-3 my-lg-0" role="search" onSubmit={submitSearch}>
            <i className="bi bi-search" aria-hidden="true" />
            <input
              type="search"
              className="form-control"
              placeholder="Buscar livros, autores ou leitores..."
              aria-label="Buscar livros, autores ou leitores"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </form>

          <div className="d-flex align-items-center gap-2 ms-lg-3">
            {isAuthenticated ? (
              <>
                <Dropdown align={{ lg: 'end' }}>
                  <Dropdown.Toggle variant="link" id="user-menu" className="user-toggle">
                    <Avatar user={user} size={36} />
                    <span className="d-none d-xl-inline ms-2">{user.name}</span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="rt-menu">
                    <Dropdown.Item as={Link} to="/perfil">Meu perfil</Dropdown.Item>
                    <Dropdown.Item as={Link} to="/biblioteca">Minha biblioteca</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
                <button type="button" className="btn btn-ghost" onClick={handleLogout}>Sair</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">Entrar</Link>
                <Link to="/cadastro" className="btn btn-gold">Cadastrar-se</Link>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
}
