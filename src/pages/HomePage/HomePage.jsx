import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import AnimalCard from '../../components/AnimalCard/AnimalCard';
import Button from '../../components/Button/Button';
import EmptyState from '../../components/EmptyState/EmptyState';
import Loader from '../../components/Loader/Loader';
import Tooltip from '../../components/Tooltip/Tooltip';
import { ANIMAL_STATUS, SPECIES_EMOJI, SPECIES_OPTIONS } from '../../constants/animalOptions';
import { useAnimals } from '../../hooks/useAnimals';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './HomePage.css';

const FEATURED_LIMIT = 6;

const STEPS = [
  { icon: '🔎', title: 'Encontre', text: 'Explore o catálogo e use os filtros por espécie e idade.' },
  { icon: '📝', title: 'Demonstre interesse', text: 'Preencha o formulário de adoção do animal escolhido.' },
  { icon: '🏡', title: 'Leve para casa', text: 'Nossa equipe entra em contato para concluir a adoção.' },
];

export default function HomePage() {
  useDocumentTitle('Início');
  const navigate = useNavigate();
  const { animals, isLoading, error, reload } = useAnimals();

  const availableAnimals = useMemo(
    () => animals.filter((animal) => animal.status === ANIMAL_STATUS.AVAILABLE),
    [animals],
  );
  const featuredAnimals = availableAnimals.slice(0, FEATURED_LIMIT);
  const adoptedCount = animals.length - availableAnimals.length;

  function renderAvailableAnimals() {
    if (isLoading) return <Loader message="Buscando amigos disponíveis..." />;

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

    if (featuredAnimals.length === 0) {
      return (
        <EmptyState
          icon="🏡"
          title="Nenhum animal disponível no momento"
          message="Todos os nossos amigos já encontraram um lar! Que tal cadastrar um novo animal?"
        >
          <Button to="/cadastro">Cadastrar animal</Button>
        </EmptyState>
      );
    }

    return (
      <div className="grid-cards">
        {featuredAnimals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    );
  }

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__tag">💛 Adoção responsável</span>
          <h1 className="hero__title">
            Encontre seu novo <span>melhor amigo</span>
          </h1>
          <p className="hero__text">
            Cães, gatos, coelhos e pássaros esperando por uma família cheia de amor.
            Conheça os animais disponíveis e transforme uma vida hoje.
          </p>
          <div className="hero__actions">
            <Button to="/animais" size="lg" icon="🐾">
              Ver animais
            </Button>
            <Tooltip text="Tem um animal para doar? Cadastre-o aqui">
              <Button to="/cadastro" size="lg" variant="outline">
                Cadastrar animal
              </Button>
            </Tooltip>
          </div>
          <div className="hero__species" aria-label="Atalhos por espécie">
            {SPECIES_OPTIONS.map((species) => (
              <Tooltip key={species} text={`Ver apenas: ${species}`} position="bottom">
                <button
                  type="button"
                  className="hero__species-btn"
                  onClick={() => navigate(`/animais?especie=${encodeURIComponent(species)}`)}
                  aria-label={`Filtrar por ${species}`}
                >
                  {SPECIES_EMOJI[species]}
                </button>
              </Tooltip>
            ))}
          </div>
        </div>
        <div className="hero__illustration" aria-hidden="true">
          <span>🐶</span>
          <span>🐱</span>
          <span>🐰</span>
          <span>🐦</span>
        </div>
      </section>

      <section className="home-stats" aria-label="Números da plataforma">
        <div className="home-stats__item">
          <strong>{isLoading ? '…' : availableAnimals.length}</strong>
          <span>disponíveis para adoção</span>
        </div>
        <div className="home-stats__item">
          <strong>{isLoading ? '…' : adoptedCount}</strong>
          <span>já adotados</span>
        </div>
        <div className="home-stats__item">
          <strong>{SPECIES_OPTIONS.length}</strong>
          <span>espécies diferentes</span>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Disponíveis para adoção</h2>
          {!isLoading && !error && availableAnimals.length > FEATURED_LIMIT && (
            <Button to="/animais" variant="ghost">
              Ver todos ({availableAnimals.length}) →
            </Button>
          )}
        </div>
        {renderAvailableAnimals()}
      </section>

      <section className="section">
        <h2 className="section__title">Como funciona</h2>
        <ol className="home-steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="home-steps__item card-surface">
              <span className="home-steps__number">{index + 1}</span>
              <span className="home-steps__icon" aria-hidden="true">{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
