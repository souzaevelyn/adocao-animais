import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import AnimalAvatar from '../../components/AnimalAvatar/AnimalAvatar';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import EmptyState from '../../components/EmptyState/EmptyState';
import InfoList from '../../components/InfoList/InfoList';
import Loader from '../../components/Loader/Loader';
import Tooltip from '../../components/Tooltip/Tooltip';
import { ANIMAL_STATUS } from '../../constants/animalOptions';
import { useAnimal } from '../../hooks/useAnimal';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatAge } from '../../utils/age';
import { formatYesNo } from '../../utils/formatters';
import './AnimalDetailsPage.css';

export default function AnimalDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { animal, isLoading, error, reload } = useAnimal(id);
  const [successMessage, setSuccessMessage] = useState(location.state?.successMessage ?? null);

  useDocumentTitle(animal ? animal.name : 'Detalhes do animal');

  useEffect(() => {
    if (location.state?.successMessage) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  function handleGoBack() {
    const hasHistory = location.key !== 'default';
    if (hasHistory) {
      navigate(-1);
    } else {
      navigate('/animais');
    }
  }

  if (isLoading) return <Loader message="Carregando informações do animal..." />;

  if (error) {
    return (
      <Alert type="error" title="Erro ao carregar dados">
        <p>{error}</p>
        <Button size="sm" variant="outline" onClick={reload}>
          Tentar novamente
        </Button>
      </Alert>
    );
  }

  if (!animal) {
    return (
      <EmptyState
        icon="🐾"
        title="Animal não encontrado"
        message={`Não encontramos nenhum animal com o código "${id}". Ele pode ter sido removido.`}
      >
        <Button to="/animais">Voltar ao catálogo</Button>
      </EmptyState>
    );
  }

  const isAdopted = animal.status === ANIMAL_STATUS.ADOPTED;

  const details = [
    { icon: '🐾', label: 'Espécie', value: animal.species },
    { icon: '🧬', label: 'Raça', value: animal.breed || 'Não informada' },
    { icon: '🎂', label: 'Idade', value: formatAge(animal.ageMonths) },
    { icon: '⚧️', label: 'Sexo', value: animal.sex },
    { icon: '📏', label: 'Porte', value: animal.size },
    { icon: '📍', label: 'Cidade', value: animal.city },
    { icon: '💉', label: 'Vacinado', value: formatYesNo(animal.vaccinated) },
    { icon: '✂️', label: 'Castrado', value: formatYesNo(animal.neutered) },
  ];

  return (
    <div className="animal-details stack">
      {successMessage && (
        <Alert type="success" title="Cadastro realizado!" onClose={() => setSuccessMessage(null)} autoCloseMs={6000}>
          {successMessage}
        </Alert>
      )}

      <div>
        <Tooltip text="Voltar para a página anterior" position="right">
          <Button variant="ghost" size="sm" onClick={handleGoBack}>
            ← Voltar
          </Button>
        </Tooltip>
      </div>

      <article className="animal-details__card card-surface">
        <AnimalAvatar name={animal.name} species={animal.species} imageUrl={animal.imageUrl} size="lg" />

        <div className="animal-details__info">
          <div className="animal-details__heading">
            <h1>{animal.name}</h1>
            {isAdopted ? (
              <Badge variant="muted">Adotado 💜</Badge>
            ) : (
              <Badge variant="success">Disponível para adoção</Badge>
            )}
          </div>

          <p className="animal-details__description">{animal.description}</p>

          <InfoList items={details} />

          {isAdopted && (
            <Alert type="info" title="Este amigo já encontrou um lar">
              Que tal conhecer outros animais disponíveis no catálogo?
            </Alert>
          )}

          <div className="animal-details__actions">
            {isAdopted ? (
              <Button to="/animais?disponiveis=1">Ver animais disponíveis</Button>
            ) : (
              <Tooltip text={`Envie seu interesse em adotar ${animal.name}`}>
                <Button size="lg" icon="❤️" onClick={() => navigate(`/adocao/${animal.id}`)}>
                  Quero adotar {animal.name}
                </Button>
              </Tooltip>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
