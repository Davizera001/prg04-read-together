import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { followUser, getFollowing, getMe, getUserByUsername, unfollowUser, updateMe } from '../services/userService';
import { deleteReview, getMyReviews, getUserReviews, updateReview } from '../services/reviewService';
import { getErrorMessage } from '../services/api';
import { PAGE_SIZE } from '../constants';
import { memberSince, formatNumber } from '../utils/format';
import { Breadcrumbs, BackButton } from './PageNav';
import Avatar from './Avatar';
import Pagination from './Pagination';
import ProfileReviewItem from './ProfileReviewItem';
import UserListItem from './UserListItem';
import EditReviewModal from './EditReviewModal';
import ConfirmModal from './ConfirmModal';
import { EmptyState, ErrorState, Loading } from './StateViews';

export default function ProfileView({ username, isOwnPage = false }) {
  const { user: me, isAuthenticated, updateUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [tab, setTab] = useState('reviews');
  const [rPage, setRPage] = useState(0);
  const [fPage, setFPage] = useState(0);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [followBusy, setFollowBusy] = useState(false);
  const [actionError, setActionError] = useState('');

  const profile = useAsync(() => (isOwnPage ? getMe() : getUserByUsername(username)), [username, isOwnPage]);
  const reviews = useAsync(
    () => (isOwnPage
      ? getMyReviews({ page: rPage, size: PAGE_SIZE.reviews })
      : getUserReviews(username, { page: rPage, size: PAGE_SIZE.reviews })),
    [username, isOwnPage, rPage],
  );
  const p = profile.data;
  const following = useAsync(
    () => (tab === 'following' && p?.username ? getFollowing(p.username, { page: fPage, size: PAGE_SIZE.following }) : Promise.resolve(null)),
    [tab, p?.username, fPage],
  );

  useDocumentTitle(p ? (isOwnPage ? 'Meu Perfil' : p.name) : 'Perfil');

  if (profile.loading && !p) return <Loading label="Carregando perfil..." />;
  if (profile.error && !p) return <ErrorState error={profile.error} onRetry={profile.reload} />;

  const isOwner = !!me && me.id === p.id;
  const firstName = p.name.split(' ')[0];

  const toggleFollow = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location.pathname, notice: 'Entre na sua conta para seguir outros leitores.' } });
      return;
    }
    setFollowBusy(true);
    setActionError('');
    try {
      if (p.followedByCurrentUser) await unfollowUser(p.id);
      else await followUser(p.id);
      profile.reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setFollowBusy(false);
    }
  };

  const saveReview = async (values) => {
    await updateReview(editing.id, values);
    setEditing(null);
    reviews.reload();
  };

  const confirmDelete = async () => {
    await deleteReview(deleting.id);
    const wasLast = reviews.data?.content.length === 1 && rPage > 0;
    setDeleting(null);
    if (wasLast) setRPage(rPage - 1);
    else reviews.reload();
    profile.reload();
  };

  const tabButton = (key, label) => (
    <button type="button" role="tab" aria-selected={tab === key} className={`rt-tab ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>
      {label}
    </button>
  );

  return (
    <div className="rt-container rt-container--md page">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <Breadcrumbs className="mb-0" items={[{ label: 'Início', to: '/' }, { label: isOwnPage ? 'Meu Perfil' : p.name }]} />
        <BackButton to="/">Voltar para o Início</BackButton>
      </div>

      <section className="rt-card profile-head">
        <span className="ribbon ribbon--right" aria-hidden="true" />
        <div className="profile-head__main">
          <Avatar user={p} size={96} />
          <div className="min-w-0">
            <h1 className="h2 mb-1">{p.name}</h1>
            <p className="text-muted mb-2">@{p.username}</p>
            <span className="since-badge"><i className="bi bi-person me-1" aria-hidden="true" />Membro desde {memberSince(p.createdAt)}</span>
            {p.bio && <p className="profile-bio">{p.bio}</p>}
            <div className="d-flex flex-wrap gap-2 mt-3">
              {isOwner ? (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTab('edit')}>
                  <i className="bi bi-pencil me-2" aria-hidden="true" />Editar Perfil
                </button>
              ) : (
                <button
                  type="button"
                  className={`btn btn-sm ${p.followedByCurrentUser ? 'btn-ghost' : 'btn-gold'}`}
                  onClick={toggleFollow}
                  disabled={followBusy}
                  title={p.followedByCurrentUser ? 'Deixar de seguir' : undefined}
                >
                  <i className={`bi ${p.followedByCurrentUser ? 'bi-person-check' : 'bi-person-plus'} me-2`} aria-hidden="true" />
                  {p.followedByCurrentUser ? 'Seguindo' : 'Seguir'}
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="stats-panel">
          <div className="stat"><strong>{formatNumber(p.booksCount)}</strong><span>Livros na biblioteca</span></div>
          <div className="stat"><strong>{formatNumber(p.reviewsCount)}</strong><span>Avaliações</span></div>
          <div className="stat"><strong>{formatNumber(p.followingCount)}</strong><span>Seguindo</span></div>
          <div className="stat"><strong>{formatNumber(p.followersCount)}</strong><span>Seguidores</span></div>
        </div>
      </section>

      {actionError && <div className="alert alert-danger mt-3" role="alert">{actionError}</div>}

      <h2 className="section-title mt-5">
        <i className="bi bi-feather" aria-hidden="true" />
        {isOwner ? 'Gerenciar Minhas Avaliações' : `Avaliações de ${firstName}`}
      </h2>

      <div className="rt-tabs" role="tablist">
        {tabButton('reviews', `${isOwner ? 'Minhas Avaliações' : 'Avaliações'} (${p.reviewsCount})`)}
        {tabButton('following', `Seguindo (${p.followingCount})`)}
        {isOwner && tabButton('edit', 'Editar Dados')}
      </div>

      <div className="mt-4" role="tabpanel">
        {tab === 'reviews' && (
          <>
            {reviews.loading && !reviews.data && <Loading label="Carregando avaliações..." />}
            {reviews.error && <ErrorState error={reviews.error} onRetry={reviews.reload} />}
            {reviews.data && reviews.data.content.length === 0 && (
              <EmptyState
                icon="bi-chat-square-text"
                title={isOwner ? 'Você ainda não avaliou nenhum livro' : `${firstName} ainda não publicou avaliações`}
                action={isOwner && <Link to="/livros" className="btn btn-gold">Explorar livros</Link>}
              >
                {isOwner && 'Escolha um livro do catálogo e conte o que achou.'}
              </EmptyState>
            )}
            {reviews.data && reviews.data.content.length > 0 && (
              <div className={`d-grid gap-3 ${reviews.loading ? 'is-loading' : ''}`}>
                {reviews.data.content.map((r) => (
                  <ProfileReviewItem key={r.id} review={r} isOwner={isOwner} onEdit={setEditing} onDelete={setDeleting} />
                ))}
              </div>
            )}
            {reviews.data && <Pagination page={reviews.data.number} totalPages={reviews.data.totalPages} onChange={setRPage} />}
          </>
        )}

        {tab === 'following' && (
          <>
            {following.loading && !following.data && <Loading label="Carregando..." />}
            {following.error && <ErrorState error={following.error} onRetry={following.reload} />}
            {following.data && following.data.content.length === 0 && (
              <EmptyState icon="bi-people" title={isOwner ? 'Você ainda não segue ninguém' : `${firstName} ainda não segue ninguém`}>
                {isOwner && 'Abra o perfil de um leitor para começar a segui-lo.'}
              </EmptyState>
            )}
            {following.data && following.data.content.length > 0 && (
              <div className="row g-3 row-cols-1 row-cols-md-2">
                {following.data.content.map((u) => <div className="col" key={u.id}><UserListItem user={u} /></div>)}
              </div>
            )}
            {following.data && <Pagination page={following.data.number} totalPages={following.data.totalPages} onChange={setFPage} />}
          </>
        )}

        {tab === 'edit' && isOwner && (
          <EditProfileForm
            profile={p}
            onSaved={(updated) => {
              updateUser({ name: updated.name, bio: updated.bio, avatarUrl: updated.avatarUrl });
              profile.setData((d) => ({ ...d, ...updated }));
            }}
          />
        )}
      </div>

      <EditReviewModal review={editing} show={!!editing} onClose={() => setEditing(null)} onSave={saveReview} />
      <ConfirmModal
        show={!!deleting}
        title="Excluir avaliação"
        confirmLabel="Excluir"
        danger
        onConfirm={confirmDelete}
        onClose={() => setDeleting(null)}
      >
        Tem certeza de que deseja excluir sua avaliação de <strong>{deleting?.book.title}</strong>? Essa ação não pode ser desfeita.
      </ConfirmModal>
    </div>
  );
}

function resizeImageToDataUrl(file, maxSize = 200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.85));
      };
      img.onerror = () => reject(new Error('Arquivo de imagem inválido.'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Não foi possível ler o arquivo.'));
    reader.readAsDataURL(file);
  });
}

function EditProfileForm({ profile, onSaved }) {
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    if (!file.type.startsWith('image/')) {
      setError('Selecione um arquivo de imagem (PNG, JPG ou WebP).');
      return;
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file, 200);
      setAvatarUrl(dataUrl);
    } catch (err) {
      setError(err.message);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (name.trim().length < 2) {
      setError('Informe um nome de exibição com pelo menos 2 caracteres.');
      return;
    }
    setSaving(true);
    try {
      const updated = await updateMe({
        name: name.trim(),
        bio: bio.trim(),
        avatarUrl: avatarUrl.trim(),
      });
      onSaved(updated);
      setSuccess('Dados atualizados.');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="rt-card p-4" onSubmit={submit} style={{ maxWidth: 640 }}>
      <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
        <Avatar user={{ name, avatarUrl: avatarUrl.trim() || null }} size={72} />
        <div className="flex-grow-1">
          <label htmlFor="ep-avatar-file" className="form-label mb-1">Foto de perfil (PNG / JPG)</label>
          <div className="d-flex flex-wrap gap-2">
            <label htmlFor="ep-avatar-file" className="btn btn-ghost btn-sm mb-0">
              <i className="bi bi-upload me-2" aria-hidden="true" />Escolher do computador
            </label>
            {avatarUrl && (
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setAvatarUrl('')}>
                Remover foto
              </button>
            )}
          </div>
          <input
            id="ep-avatar-file"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="d-none"
            onChange={handleFileChange}
          />
          <div className="form-text">A imagem é ajustada automaticamente para 200×200 px.</div>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="ep-name" className="form-label">Nome de exibição</label>
        <input id="ep-name" className="form-control" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label htmlFor="ep-username" className="form-label">Nome de usuário</label>
        <input id="ep-username" className="form-control" value={`@${profile.username}`} disabled />
      </div>
      {profile.email && (
        <div className="mb-3">
          <label htmlFor="ep-email" className="form-label">E-mail</label>
          <input id="ep-email" className="form-control" value={profile.email} disabled />
        </div>
      )}
      <div className="mb-3">
        <label htmlFor="ep-bio" className="form-label">Biografia</label>
        <textarea id="ep-bio" className="form-control" rows={3} maxLength={300} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Conte um pouco sobre suas leituras." />
        <div className="form-text text-end">{bio.length}/300</div>
      </div>
      <button type="submit" className="btn btn-gold" disabled={saving}>{saving ? 'Salvando...' : 'Salvar alterações'}</button>
      {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}
      {success && <div className="alert alert-success mt-3 mb-0" role="status">{success}</div>}
    </form>
  );
}