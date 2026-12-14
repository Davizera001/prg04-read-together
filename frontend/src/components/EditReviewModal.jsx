import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { StarRatingInput } from './StarRating';
import { getErrorMessage } from '../services/api';

// onSave({ rating, comment }) deve devolver uma Promise; o pai fecha o modal em caso de sucesso.
export default function EditReviewModal({ review, show, onClose, onSave }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (show && review) {
      setRating(review.rating);
      setComment(review.comment || '');
      setError('');
    }
  }, [show, review]);

  const submit = async (e) => {
    e.preventDefault();
    if (rating < 1) {
      setError('Escolha uma nota de 1 a 5 estrelas.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave({ rating, comment: comment.trim() });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show={show} onHide={saving ? undefined : onClose} centered contentClassName="rt-modal">
      <form onSubmit={submit}>
        <Modal.Header closeButton>
          <Modal.Title as="h2" className="h4">Editar avaliação{review ? `: ${review.book.title}` : ''}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <label className="form-label">Sua nota</label>
          <div className="mb-3"><StarRatingInput value={rating} onChange={setRating} /></div>
          <label htmlFor="edit-comment" className="form-label">Comentário</label>
          <textarea
            id="edit-comment"
            className="form-control"
            rows={4}
            maxLength={1000}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Escreva seu comentário sobre o livro..."
          />
          <div className="form-text text-end">{comment.length}/1000</div>
          {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}
        </Modal.Body>
        <Modal.Footer>
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancelar</button>
          <button type="submit" className="btn btn-gold" disabled={saving}>{saving ? 'Salvando...' : 'Salvar alterações'}</button>
        </Modal.Footer>
      </form>
    </Modal>
  );
}
