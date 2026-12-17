import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import Tooltip from '../../components/Tooltip/Tooltip';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentTitle('Página não encontrada');
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <section className="not-found">
      <div className="not-found__code" aria-hidden="true">
        4<span>🐾</span>4
      </div>
      <h1 className="not-found__title">Página não encontrada</h1>
      <p className="not-found__text">
        Parece que esse caminho fugiu para passear! O endereço{' '}
        <code className="not-found__path">{location.pathname}</code> não existe.
      </p>
      <div className="not-found__actions">
        <Tooltip text="Retorna para a página que você estava antes">
          <Button variant="outline" onClick={() => navigate(-1)}>
            ← Voltar
          </Button>
        </Tooltip>
        <Button to="/" icon="🏠">
          Ir para o início
        </Button>
        <Button to="/animais" variant="secondary" icon="🐶">
          Ver animais
        </Button>
      </div>
    </section>
  );
}
