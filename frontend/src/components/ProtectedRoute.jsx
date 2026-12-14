import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Páginas privadas (/biblioteca e /perfil). Visitantes vão para o login e voltam depois.
// Atenção: a proteção real dos dados precisa ser feita pelo backend.
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search, notice: 'Entre na sua conta para acessar esta página.' }}
      />
    );
  }
  return <Outlet />;
}
