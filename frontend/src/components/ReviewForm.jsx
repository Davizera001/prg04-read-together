import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { StarRatingInput } from './StarRating';
import { createReview, updateReview } from '../services/reviewService';
import { getErrorMessage } from '../services/api';

// Formulário "Sua Avaliação" da página do livro.
// Regra: no máximo uma avaliação por usuário por livro => se já existe (book.userReview), o envio edita (PUT).
export default function ReviewForm({ book, onSaved }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const existing = book.userReview;

  const [rating, setRating] = useState(existing?.rating || 0);
  const [comment, setComment] = useState(existing?.comment || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setRating(existing?.rating || 0);
    setComment(existing?.comment || '');
  }, [existing?.id, existing?.rating, existing?.comment]);

  if (!isAuthenticated) {
    return (
      <section className="rt-card p-4 mb-5" aria-labelledby="sua-avaliacao">
        <h2 id="sua-avaliacao" className="h4 mb-2">Sua Avaliação</h2>
        <p className="text-muted">Entre na sua conta para avaliar este livro e curtir comentários de outros leitores.</p>
        <div className="d-flex gap-2">
          <Link to="/login" state={{ from: location.pathname }} className="btn btn-gold">Entrar</Link>
          <Link to="/cadastro" className="btn btn-ghost">Cadastrar-se</Link>
        </div>
      </section>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (rating < 1) {
      setError('Escolha uma nota de 1 a 5 estrelas.');
      return;
    }
    setSaving(true);
    try {
      const data = { rating, comment: comment.trim() };
      if (existing) await updateReview(existing.id, data); // PUT /api/reviews/{id}
      else await createReview(book.id, data); // POST /api/books/{id}/reviews
      setSuccess(existing ? 'Avaliação atualizada.' : 'Avaliação registrada.');
      onSaved();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mb-5" aria-labelledby="sua-avaliacao">
      <h2 id="sua-avaliacao" className="h4 mb-3">Sua Avaliação</h2>
      <form onSubmit={submit}>
        <div className="d-flex align-items-center gap-3 mb-3">
          <span className="text-muted">Sua nota:</span>
          <StarRatingInput value={rating} onChange={setRating} disabled={saving} />
        </div>
        <label htmlFor="review-comment" className="visually-hidden">Comentário sobre o livro</label>
        <textarea
          id="review-comment"
          className="form-control"
          rows={3}
          maxLength={1000}
          placeholder="Escreva seu comentário sobre o livro..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={saving}
        />
        <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
          <button type="submit" className="btn btn-gold" disabled={saving}>
            {saving ? 'Salvando...' : existing ? 'Atualizar Avaliação' : 'Registrar Avaliação'}
          </button>
          <small className="text-muted">{comment.length}/1000</small>
        </div>
        {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}
        {success && <div className="alert alert-success mt-3 mb-0" role="status">{success}</div>}
      </form>
    </section>
  );
}
