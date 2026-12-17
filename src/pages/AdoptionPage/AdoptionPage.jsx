import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import AnimalCard from '../../components/AnimalCard/AnimalCard';
import Button from '../../components/Button/Button';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import FormField from '../../components/FormField/FormField';
import InfoList from '../../components/InfoList/InfoList';
import Loader from '../../components/Loader/Loader';
import PageHeader from '../../components/PageHeader/PageHeader';
import { ANIMAL_STATUS, HOUSING_OPTIONS, SPECIES_EMOJI } from '../../constants/animalOptions';
import { useAnimals } from '../../hooks/useAnimals';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { sendAdoptionRequest } from '../../services/animalService';
import { formatAge } from '../../utils/age';
import { formatPhone, formatYesNo } from '../../utils/formatters';
import { validateAdoptionForm } from '../../utils/validators';
import './AdoptionPage.css';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  housing: '',
  hasOtherPets: false,
  reason: '',
  acceptTerms: false,
};

export default function AdoptionPage() {
  useDocumentTitle('Adoção');
  const { id } = useParams();
  const navigate = useNavigate();
  const { animals, isLoading, error, reload } = useAnimals();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [confirmedRequest, setConfirmedRequest] = useState(null);

  const availableAnimals = useMemo(
    () => animals.filter((animal) => animal.status === ANIMAL_STATUS.AVAILABLE),
    [animals],
  );
  const selectedAnimal = animals.find((animal) => String(animal.id) === String(id));
  const isSelectedAvailable = selectedAnimal?.status === ANIMAL_STATUS.AVAILABLE;
  const selectedAnimalId = isSelectedAvailable ? selectedAnimal.id : '';

  const animalOptions = availableAnimals.map((animal) => ({
    value: animal.id,
    label: `${SPECIES_EMOJI[animal.species] ?? '🐾'} ${animal.name} — ${animal.species}, ${formatAge(animal.ageMonths)}`,
  }));

  function clearError(name) {
    if (!errors[name]) return;
    setErrors((current) => {
      const { [name]: _removed, ...rest } = current;
      return rest;
    });
  }

  function handleAnimalChange(event) {
    const animalId = event.target.value;
    navigate(animalId ? `/adocao/${animalId}` : '/adocao', { replace: true });
    clearError('animalId');
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    let nextValue = type === 'checkbox' ? checked : value;
    if (name === 'phone') nextValue = formatPhone(value);

    setValues((current) => ({ ...current, [name]: nextValue }));
    clearError(name);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateAdoptionForm({ ...values, animalId: selectedAnimalId });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsModalOpen(true);
    }
  }

  async function handleConfirm() {
    setIsSubmitting(true);
    try {
      const request = await sendAdoptionRequest({
        ...values,
        animalId: selectedAnimal.id,
        animalName: selectedAnimal.name,
      });
      setConfirmedRequest(request);
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitError('Não foi possível enviar seu pedido. Tente novamente em instantes.');
    } finally {
      setIsSubmitting(false);
      setIsModalOpen(false);
    }
  }

  if (isLoading) return <Loader message="Carregando animais disponíveis..." />;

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

  if (confirmedRequest) {
    return (
      <div className="adoption-page adoption-page--success stack">
        <span className="adoption-page__success-icon" aria-hidden="true">🎉</span>
        <Alert type="success" title="Pedido de adoção enviado com sucesso!">
          Obrigado, {confirmedRequest.fullName.split(' ')[0]}! Nossa equipe entrará em contato pelo
          e-mail <strong>{confirmedRequest.email}</strong> em até 3 dias úteis.
        </Alert>
        <div className="card-surface">
          <h2 className="adoption-page__summary-title">Resumo do pedido</h2>
          <InfoList
            items={[
              { icon: '🔖', label: 'Protocolo', value: confirmedRequest.protocol },
              { icon: '🐾', label: 'Animal', value: confirmedRequest.animalName },
              { icon: '👤', label: 'Nome', value: confirmedRequest.fullName },
              { icon: '📞', label: 'Telefone', value: confirmedRequest.phone },
              { icon: '🏠', label: 'Moradia', value: confirmedRequest.housing },
              { icon: '🐕', label: 'Outros pets', value: formatYesNo(confirmedRequest.hasOtherPets) },
            ]}
          />
        </div>
        <div className="form-actions">
          <Button variant="outline" to="/">
            Voltar ao início
          </Button>
          <Button to="/animais?disponiveis=1">Conhecer outros animais</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="adoption-page">
      <PageHeader
        icon="❤️"
        title="Quero adotar"
        subtitle="Preencha o formulário para demonstrar interesse na adoção. Entraremos em contato para os próximos passos."
      />

      {id && !selectedAnimal && (
        <div className="adoption-page__notice">
          <Alert type="warning" title="Animal não encontrado">
            O animal informado no endereço não existe. Escolha um dos animais disponíveis abaixo.
          </Alert>
        </div>
      )}

      {selectedAnimal && !isSelectedAvailable && (
        <div className="adoption-page__notice">
          <Alert type="warning" title={`${selectedAnimal.name} já foi adotado`}>
            Esse amigo já encontrou um lar. Que tal escolher outro animal disponível?
          </Alert>
        </div>
      )}

      {submitError && (
        <div className="adoption-page__notice">
          <Alert type="error" title="Erro no envio" onClose={() => setSubmitError(null)}>
            {submitError}
          </Alert>
        </div>
      )}

      <div className="adoption-page__layout">
        <form className="card-surface" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-grid__full">
              <FormField
                label="Animal"
                name="animalId"
                as="select"
                placeholder={animalOptions.length ? 'Selecione o animal' : 'Nenhum animal disponível'}
                options={animalOptions}
                value={selectedAnimalId}
                onChange={handleAnimalChange}
                error={errors.animalId}
                hint="Somente animais disponíveis aparecem nesta lista."
                required
              />
            </div>
            <FormField label="Nome completo" name="fullName" value={values.fullName} onChange={handleChange} error={errors.fullName} placeholder="Ex.: Maria da Silva" autoComplete="name" required />
            <FormField label="E-mail" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} placeholder="voce@email.com" autoComplete="email" required />
            <FormField label="Telefone" name="phone" type="tel" value={values.phone} onChange={handleChange} error={errors.phone} placeholder="(11) 91234-5678" autoComplete="tel" required />
            <FormField label="Tipo de moradia" name="housing" as="select" options={HOUSING_OPTIONS} value={values.housing} onChange={handleChange} error={errors.housing} hint="Nos ajuda a avaliar se o ambiente é adequado ao animal." required />
            <div className="form-grid__full">
              <FormField label="Por que você quer adotar?" name="reason" as="textarea" value={values.reason} onChange={handleChange} error={errors.reason} placeholder="Conte sobre sua rotina, experiência com animais e o que espera da adoção." required />
            </div>
            <div className="form-grid__full stack">
              <FormField type="checkbox" name="hasOtherPets" label="Já tenho outros animais em casa" checked={values.hasOtherPets} onChange={handleChange} />
              <FormField type="checkbox" name="acceptTerms" label="Declaro que me comprometo com os cuidados, a saúde e o bem-estar do animal adotado." checked={values.acceptTerms} onChange={handleChange} error={errors.acceptTerms} />
            </div>
          </div>

          <div className="form-actions">
            <Button type="submit" icon="📨" size="lg">
              Enviar interesse
            </Button>
          </div>
        </form>

        <aside className="adoption-page__aside" aria-label="Animal selecionado">
          {isSelectedAvailable ? (
            <>
              <h2 className="adoption-page__aside-title">Animal escolhido</h2>
              <AnimalCard animal={selectedAnimal} showActions={false} />
            </>
          ) : (
            <div className="card-surface adoption-page__tips">
              <h2 className="adoption-page__aside-title">Dicas para uma adoção responsável</h2>
              <ul>
                <li>🏡 Verifique se sua casa tem espaço adequado.</li>
                <li>⏰ Animais precisam de tempo e atenção diária.</li>
                <li>💉 Mantenha vacinas e consultas em dia.</li>
                <li>💰 Considere os custos com alimentação e saúde.</li>
              </ul>
            </div>
          )}
        </aside>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        title="Confirmar pedido de adoção?"
        confirmLabel="Confirmar envio"
        isConfirming={isSubmitting}
        onConfirm={handleConfirm}
        onCancel={() => setIsModalOpen(false)}
      >
        <p>
          Você está demonstrando interesse em adotar <strong>{selectedAnimal?.name}</strong>. Ao
          confirmar, seus dados serão enviados para a equipe responsável.
        </p>
      </ConfirmModal>
    </div>
  );
}
