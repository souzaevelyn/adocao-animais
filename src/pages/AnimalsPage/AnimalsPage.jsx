import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import AnimalCard from '../../components/AnimalCard/AnimalCard';
import Button from '../../components/Button/Button';
import EmptyState from '../../components/EmptyState/EmptyState';
import FormField from '../../components/FormField/FormField';
import Loader from '../../components/Loader/Loader';
import PageHeader from '../../components/PageHeader/PageHeader';
import SearchBar from '../../components/SearchBar/SearchBar';
import Tooltip from '../../components/Tooltip/Tooltip';
import { AGE_RANGES, ANIMAL_STATUS, SPECIES_OPTIONS } from '../../constants/animalOptions';
import { useAnimals } from '../../hooks/useAnimals';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getAgeRange } from '../../utils/age';
import './AnimalsPage.css';

const FILTER_KEYS = {
  species: 'especie',
  age: 'idade',
  search: 'busca',
  onlyAvailable: 'disponiveis',
};

const AGE_OPTIONS = AGE_RANGES.map(({ value, label }) => ({ value, label }));

function normalize(text = '') {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export default function AnimalsPage() {
  useDocumentTitle('Animais');
  const { animals, isLoading, error, reload } = useAnimals();
  const [searchParams, setSearchParams] = useSearchParams();

  const species = searchParams.get(FILTER_KEYS.species) ?? '';
  const age = searchParams.get(FILTER_KEYS.age) ?? '';
  const search = searchParams.get(FILTER_KEYS.search) ?? '';
  const onlyAvailable = searchParams.get(FILTER_KEYS.onlyAvailable) === '1';
  const hasActiveFilters = Boolean(species || age || search || onlyAvailable);

  function updateFilter(key, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }
    setSearchParams(nextParams, { replace: true });
  }

  function clearFilters() {
    setSearchParams({}, { replace: true });
  }

  const filteredAnimals = useMemo(() => {
    const term = normalize(search);

    return animals.filter((animal) => {
      if (species && animal.species !== species) return false;
      if (age && getAgeRange(animal.ageMonths)?.value !== age) return false;
      if (onlyAvailable && animal.status !== ANIMAL_STATUS.AVAILABLE) return false;
      if (term) {
        const searchable = normalize(`${animal.name} ${animal.breed} ${animal.city}`);
        if (!searchable.includes(term)) return false;
      }
      return true;
    });
  }, [animals, species, age, search, onlyAvailable]);

  function renderResults() {
    if (isLoading) return <Loader message="Carregando catálogo de animais..." />;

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

    if (filteredAnimals.length === 0) {
      return (
        <EmptyState
          title="Nenhum animal encontrado"
          message="Não encontramos animais com os filtros selecionados. Tente ajustar a busca ou limpar os filtros."
        >
          <Button variant="outline" onClick={clearFilters}>
            Limpar filtros
          </Button>
        </EmptyState>
      );
    }

    return (
      <div className="grid-cards">
        {filteredAnimals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    );
  }

  return (
    <div className="animals-page">
      <PageHeader
        icon="🐾"
        title="Catálogo de animais"
        subtitle="Filtre por espécie e idade para encontrar o companheiro ideal para a sua família."
      >
        <Button to="/cadastro" variant="secondary" icon="➕">
          Cadastrar animal
        </Button>
      </PageHeader>

      <section className="animals-filters card-surface" aria-label="Filtros">
        <div className="animals-filters__search">
          <SearchBar
            key={search}
            value={search}
            onSearch={(term) => updateFilter(FILTER_KEYS.search, term)}
            placeholder="Buscar por nome, raça ou cidade"
          />
        </div>
        <FormField
          label="Espécie"
          name="species"
          as="select"
          placeholder="Todas as espécies"
          options={SPECIES_OPTIONS}
          value={species}
          onChange={(event) => updateFilter(FILTER_KEYS.species, event.target.value)}
        />
        <FormField
          label="Idade"
          name="age"
          as="select"
          placeholder="Todas as idades"
          options={AGE_OPTIONS}
          hint="Filhote: até 1 ano · Jovem: 1 a 3 · Adulto: 3 a 8 · Idoso: 8+"
          value={age}
          onChange={(event) => updateFilter(FILTER_KEYS.age, event.target.value)}
        />
        <div className="animals-filters__extra">
          <FormField
            type="checkbox"
            name="onlyAvailable"
            label="Somente disponíveis"
            checked={onlyAvailable}
            onChange={(event) => updateFilter(FILTER_KEYS.onlyAvailable, event.target.checked ? '1' : '')}
          />
          <Tooltip text="Remove todos os filtros aplicados">
            <Button variant="ghost" size="sm" onClick={clearFilters} disabled={!hasActiveFilters}>
              Limpar filtros
            </Button>
          </Tooltip>
        </div>
      </section>

      {!isLoading && !error && (
        <p className="animals-page__count" aria-live="polite">
          {filteredAnimals.length === animals.length
            ? `Mostrando todos os ${animals.length} animais`
            : `${filteredAnimals.length} de ${animals.length} animais encontrados`}
        </p>
      )}

      {renderResults()}
    </div>
  );
}
