import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { addToLibrary, removeFromLibrary } from '../services/libraryService';
import { getErrorMessage } from '../services/api';

/**
 * Adiciona/remove um livro da biblioteca. Visitantes são enviados ao login.
 * onChange(bookId, novoValorDeInLibrary) é chamado após o sucesso.
 */
export default function useLibraryToggle(onChange) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');

  const toggle = async (book) => {
    if (!isAuthenticated) {
      navigate('/login', {
        state: { from: location.pathname + location.search, notice: 'Entre na sua conta para montar sua biblioteca.' },
      });
      return;
    }
    setBusyId(book.id);
    setError('');
    try {
      if (book.inLibrary) await removeFromLibrary(book.id);
      else await addToLibrary(book.id);
      onChange?.(book.id, !book.inLibrary);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  return { toggle, busyId, error, clearError: () => setError('') };
}
