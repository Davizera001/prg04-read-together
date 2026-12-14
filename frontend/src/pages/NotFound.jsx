import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/StateViews';

export default function NotFound() {
  useDocumentTitle('Página não encontrada');
  return (
    <div className="rt-container page">
      <EmptyState
        icon="bi-compass"
        title="Página não encontrada"
        action={<Link to="/" className="btn btn-gold">Voltar para o início</Link>}
      >
        O endereço que você acessou não existe ou foi movido.
      </EmptyState>
    </div>
  );
}
