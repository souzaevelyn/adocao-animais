import { useNavigate } from 'react-router-dom';
import { ANIMAL_STATUS } from '../../constants/animalOptions';
import { formatAge } from '../../utils/age';
import AnimalAvatar from '../AnimalAvatar/AnimalAvatar';
import Badge from '../Badge/Badge';
import Button from '../Button/Button';
import Tooltip from '../Tooltip/Tooltip';
import './AnimalCard.css';

export default function AnimalCard({ animal, showActions = true }) {
  const navigate = useNavigate();
  const isAdopted = animal.status === ANIMAL_STATUS.ADOPTED;

  return (
    <article className={`animal-card ${isAdopted ? 'animal-card--adopted' : ''}`}>
      <div className="animal-card__media">
        <AnimalAvatar name={animal.name} species={animal.species} imageUrl={animal.imageUrl} />
        <span className="animal-card__status">
          {isAdopted ? (
            <Badge variant="muted">Adotado 💜</Badge>
          ) : (
            <Badge variant="success">Disponível</Badge>
          )}
        </span>
      </div>

      <div className="animal-card__body">
        <h3 className="animal-card__title">{animal.name || 'Sem nome'}</h3>
        <div className="animal-card__badges">
          {animal.species && <Badge variant="primary">{animal.species}</Badge>}
          {animal.ageMonths !== '' && animal.ageMonths !== undefined && (
            <Badge>{formatAge(animal.ageMonths)}</Badge>
          )}
          {animal.sex && <Badge>{animal.sex}</Badge>}
          {animal.size && <Badge>{animal.size}</Badge>}
        </div>
        {animal.city && <p className="animal-card__city">📍 {animal.city}</p>}
        <p className="animal-card__description">
          {animal.description || 'A descrição do animal aparecerá aqui.'}
        </p>
      </div>

      {showActions && (
        <div className="animal-card__actions">
          <Button to={`/animais/${animal.id}`} variant="outline" size="sm">
            Ver detalhes
          </Button>
          <Tooltip text={isAdopted ? 'Este animal já encontrou um lar' : 'Preencha o formulário de interesse'}>
            <Button
              size="sm"
              icon="❤️"
              disabled={isAdopted}
              onClick={() => navigate(`/adocao/${animal.id}`)}
            >
              Quero adotar
            </Button>
          </Tooltip>
        </div>
      )}
    </article>
  );
}
