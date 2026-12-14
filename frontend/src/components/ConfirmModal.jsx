import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { getErrorMessage } from '../services/api';

export default function ConfirmModal({ show, title, children, confirmLabel = 'Confirmar', danger = false, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = async () => {
    setBusy(true);
    setError('');
    try {
      await onConfirm();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal show={show} onHide={busy ? undefined : onClose} centered contentClassName="rt-modal">
      <Modal.Header closeButton>
        <Modal.Title as="h2" className="h4">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {children}
        {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}
      </Modal.Body>
      <Modal.Footer>
        <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>Cancelar</button>
        <button type="button" className={`btn ${danger ? 'btn-danger' : 'btn-gold'}`} onClick={handleConfirm} disabled={busy}>
          {busy ? 'Aguarde...' : confirmLabel}
        </button>
      </Modal.Footer>
    </Modal>
  );
}
