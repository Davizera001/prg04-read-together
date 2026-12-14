import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getErrorMessage } from '../services/api';
import AuthShell from '../components/AuthShell';

export default function Login() {
  useDocumentTitle('Entrar');
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';
  const notice = location.state?.notice;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  // API: POST /api/auth/login  Corpo: { email, password }  -> { user, token }
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email.trim() || !password) {
      setError('Informe e-mail e senha.');
      return;
    }
    setLoading(true);
    try {
      await login({ email: email.trim(), password }, remember);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  };

  if (isAuthenticated && !loading) return <Navigate to={from} replace />;

  return (
    <AuthShell back={{ to: '/', label: 'Voltar para o início' }} action={{ to: '/cadastro', label: 'Cadastrar-se' }} size="login">
      <h1 className="auth-title">Bem-vindo de volta ao ReadTogether</h1>
      <p className="auth-sub">Entre para continuar registrando suas leituras</p>

      {notice && <div className="alert alert-warning" role="status">{notice}</div>}

      <form onSubmit={submit} noValidate>
        <div className="mb-3">
          <label htmlFor="login-email" className="form-label"><i className="bi bi-envelope me-2" aria-hidden="true" />E-mail</label>
          <input id="login-email" type="email" className="form-control form-control-lg" placeholder="seu@email.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="mb-1">
          <label htmlFor="login-password" className="form-label"><i className="bi bi-lock me-2" aria-hidden="true" />Senha</label>
          <div className="input-wrap">
            <input id="login-password" type={showPassword ? 'text' : 'password'} className="form-control form-control-lg" placeholder="Sua senha" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" className="input-wrap__btn" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}>
              <i className={`bi ${showPassword ? 'bi-eye' : 'bi-eye-slash'}`} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="text-end mb-2">
          <button type="button" className="btn-link-gold" onClick={() => setInfo('A recuperação de senha ainda não está disponível.')}>Esqueceu a senha?</button>
        </div>

        <div className="form-check mb-4">
          <input id="remember" type="checkbox" className="form-check-input" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <label htmlFor="remember" className="form-check-label">Lembrar de mim</label>
        </div>

        {info && <div className="alert alert-info" role="status">{info}</div>}
        {error && <div className="alert alert-danger" role="alert">{error}</div>}

        <button type="submit" className="btn btn-gold btn-lg w-100" disabled={loading}>
          <i className="bi bi-box-arrow-in-right me-2" aria-hidden="true" />
          {loading ? 'Entrando...' : 'Entrar na Biblioteca'}
        </button>
      </form>

      <p className="text-center text-muted mt-4 mb-0">
        Ainda não tem conta? <Link to="/cadastro" className="rt-link-gold">Cadastre-se</Link>
      </p>
    </AuthShell>
  );
}
