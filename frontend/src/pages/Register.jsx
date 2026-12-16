import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { checkUsernameAvailable, registerUser } from '../services/userService';
import { getErrorMessage } from '../services/api';
import AuthShell from '../components/AuthShell';

const USERNAME_RE = /^[a-z0-9_]{3,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STRONG_PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,72}$/;

function passwordStrength(p) {
  if (!p) return { pct: 0, label: '', cls: '' };
  let s = 0;
  if (p.length >= 8) s++;
  if (p.length >= 12) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  if (s <= 2) return { pct: 33, label: 'Fraca', cls: 'weak' };
  if (s <= 4) return { pct: 66, label: 'Média', cls: 'medium' };
  return { pct: 100, label: 'Forte', cls: 'strong' };
}

export default function Register() {
  useDocumentTitle('Criar conta');
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', confirm: '' });
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [legalModal, setLegalModal] = useState(null); // 'terms' | 'privacy' | null
  const [usernameState, setUsernameState] = useState('idle');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const strength = passwordStrength(form.password);

  useEffect(() => {
    const u = form.username.trim().toLowerCase();
    if (!u) return setUsernameState('idle');
    if (!USERNAME_RE.test(u)) return setUsernameState('invalid');
    setUsernameState('checking');
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const ok = await checkUsernameAvailable(u);
        if (!cancelled) setUsernameState(ok ? 'available' : 'taken');
      } catch {
        if (!cancelled) setUsernameState('idle');
      }
    }, 450);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [form.username]);

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Informe seu nome de exibição.';
    if (!USERNAME_RE.test(form.username.trim().toLowerCase())) e.username = 'Use de 3 a 20 letras minúsculas, números ou "_".';
    else if (usernameState === 'taken') e.username = 'Este nome de usuário já está em uso.';
    if (!EMAIL_RE.test(form.email.trim())) e.email = 'Informe um e-mail válido.';
    if (!STRONG_PASSWORD_RE.test(form.password)) {
      e.password = 'Use no mínimo 8 caracteres com maiúscula, minúscula, número e símbolo (ex.: @, #, !, .).';
    }
    if (form.confirm !== form.password) e.confirm = 'As senhas não coincidem.';
    if (!terms) e.terms = 'Você precisa aceitar os termos para continuar.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setSubmitError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      await registerUser({
        name: form.name.trim(),
        username: form.username.trim().toLowerCase(),
        email: form.email.trim(),
        password: form.password,
      });
      await login({ email: form.email.trim(), password: form.password }, true);
      navigate('/', { replace: true });
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      setLoading(false);
    }
  };

  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate('/'));
  const fieldError = (key) => errors[key] && <div className="field-error" role="alert">{errors[key]}</div>;

  if (isAuthenticated && !loading) return <Navigate to="/" replace />;

  return (
    <AuthShell back={{ to: '/login', label: 'Voltar para o login' }} action={{ to: '/login', label: 'Entrar' }} size="lg">
      <button type="button" className="btn btn-ghost btn-sm auth-card__back" onClick={goBack}>
        <i className="bi bi-arrow-left me-2" aria-hidden="true" />Voltar
      </button>
      <h1 className="auth-title text-center">Crie sua conta de Leitor</h1>
      <p className="auth-sub text-center">Comece a registrar, organizar e compartilhar suas leituras</p>

      <form onSubmit={submit} noValidate className="auth-form">
        <div className="mb-3">
          <label htmlFor="reg-name" className="form-label"><i className="bi bi-person me-2" aria-hidden="true" />Nome de exibição</label>
          <input id="reg-name" className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`} placeholder="Ex: Mariana Silva" autoComplete="name" value={form.name} onChange={set('name')} />
          {fieldError('name')}
        </div>

        <div className="mb-3">
          <label htmlFor="reg-username" className="form-label"><i className="bi bi-at me-2" aria-hidden="true" />Nome de usuário (username)</label>
          <div className="input-wrap">
            <input id="reg-username" className={`form-control form-control-lg ${errors.username ? 'is-invalid' : ''}`} placeholder="Ex: mariana_leitora" autoComplete="username" value={form.username} onChange={set('username')} />
            <span className="input-wrap__status" aria-live="polite">
              {usernameState === 'checking' && <span className="spinner-border spinner-border-sm text-secondary" aria-label="Verificando" />}
              {usernameState === 'available' && <span className="text-success"><i className="bi bi-check-lg me-1" aria-hidden="true" />Disponível</span>}
              {usernameState === 'taken' && <span className="text-danger"><i className="bi bi-x-lg me-1" aria-hidden="true" />Indisponível</span>}
            </span>
          </div>
          {fieldError('username')}
        </div>

        <div className="mb-3">
          <label htmlFor="reg-email" className="form-label"><i className="bi bi-envelope me-2" aria-hidden="true" />E-mail</label>
          <input id="reg-email" type="email" className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`} placeholder="seu@email.com" autoComplete="email" value={form.email} onChange={set('email')} />
          {fieldError('email')}
        </div>

        <div className="mb-3">
          <label htmlFor="reg-password" className="form-label"><i className="bi bi-lock me-2" aria-hidden="true" />Senha</label>
          <div className="input-wrap">
            <input id="reg-password" type={showPassword ? 'text' : 'password'} className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`} placeholder="Mín. 8 chars (Aa1@)" autoComplete="new-password" value={form.password} onChange={set('password')} />
            <button type="button" className="input-wrap__btn" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}>
              <i className={`bi ${showPassword ? 'bi-eye' : 'bi-eye-slash'}`} aria-hidden="true" />
            </button>
          </div>
          {form.password && (
            <div className="strength" aria-live="polite">
              <div className="strength__track"><div className={`strength__bar ${strength.cls}`} style={{ width: `${strength.pct}%` }} /></div>
              <span className={`strength__label ${strength.cls}`}>{strength.label}</span>
            </div>
          )}
          {fieldError('password')}
        </div>

        <div className="mb-3">
          <label htmlFor="reg-confirm" className="form-label"><i className="bi bi-lock me-2" aria-hidden="true" />Confirmar senha</label>
          <div className="input-wrap">
            <input id="reg-confirm" type={showConfirm ? 'text' : 'password'} className={`form-control form-control-lg ${errors.confirm ? 'is-invalid' : ''}`} placeholder="Repita a senha" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} />
            <button type="button" className="input-wrap__btn" onClick={() => setShowConfirm((v) => !v)} aria-label={showConfirm ? 'Ocultar confirmação' : 'Mostrar confirmação'}>
              <i className={`bi ${showConfirm ? 'bi-eye' : 'bi-eye-slash'}`} aria-hidden="true" />
            </button>
          </div>
          {fieldError('confirm')}
        </div>

        <div className="form-check mb-3">
          <input id="terms" type="checkbox" className="form-check-input" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
          <label htmlFor="terms" className="form-check-label">
            Li e concordo com os{' '}
            <button type="button" className="btn btn-link p-0 align-baseline rt-link-gold" onClick={() => setLegalModal('terms')}>
              Termos de Uso
            </button>{' '}
            e{' '}
            <button type="button" className="btn btn-link p-0 align-baseline rt-link-gold" onClick={() => setLegalModal('privacy')}>
              Política de Privacidade
            </button>
          </label>
          {fieldError('terms')}
        </div>

        {submitError && <div className="alert alert-danger" role="alert">{submitError}</div>}

        <button type="submit" className="btn btn-gold btn-lg w-100" disabled={loading}>
          <i className="bi bi-person-plus me-2" aria-hidden="true" />
          {loading ? 'Criando conta...' : 'Criar Minha Conta'}
        </button>
        <p className="text-center text-muted mt-4 mb-0">
          Já tem uma conta? <Link to="/login" className="rt-link-gold">Faça login</Link>
        </p>
      </form>

      {legalModal && (
        <div className="modal d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.72)' }} onClick={() => setLegalModal(null)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content rt-card border-secondary">
              <div className="modal-header border-secondary">
                <h5 className="modal-title">
                  {legalModal === 'terms' ? 'Termos de Uso — ReadTogether' : 'Política de Privacidade — ReadTogether'}
                </h5>
                <button type="button" className="btn-close btn-close-white" aria-label="Fechar" onClick={() => setLegalModal(null)} />
              </div>
              <div className="modal-body text-muted">
                {legalModal === 'terms' ? (
                  <>
                    <p>O <strong>ReadTogether</strong> é uma plataforma social de catalogação e resenhas literárias desenvolvida como projeto acadêmico.</p>
                    <p className="mb-0">Ao criar uma conta, você concorda em publicar avaliações respeitosas, não utilizar conteúdo ofensivo ou spam e manter suas credenciais de acesso em segurança.</p>
                  </>
                ) : (
                  <>
                    <p>Coletamos apenas os dados essenciais para o funcionamento do seu perfil de leitor: nome de exibição, nome de usuário, e-mail e sua senha criptografada (BCrypt).</p>
                    <p className="mb-0">Seus dados nunca são comercializados e você pode editar seu perfil ou excluir suas avaliações a qualquer momento.</p>
                  </>
                )}
              </div>
              <div className="modal-footer border-secondary">
                <button type="button" className="btn btn-gold btn-sm" onClick={() => { setTerms(true); setLegalModal(null); }}>
                  Concordo e fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AuthShell>
  );
}