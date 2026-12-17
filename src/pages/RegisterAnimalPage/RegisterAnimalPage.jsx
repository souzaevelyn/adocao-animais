import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../../components/Alert/Alert';
import AnimalCard from '../../components/AnimalCard/AnimalCard';
import Button from '../../components/Button/Button';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import FormField from '../../components/FormField/FormField';
import PageHeader from '../../components/PageHeader/PageHeader';
import Tooltip from '../../components/Tooltip/Tooltip';
import { SEX_OPTIONS, SIZE_OPTIONS, SPECIES_OPTIONS } from '../../constants/animalOptions';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { createAnimal } from '../../services/animalService';
import { validateAnimalForm } from '../../utils/validators';
import './RegisterAnimalPage.css';

const INITIAL_VALUES = {
  name: '',
  species: '',
  breed: '',
  ageValue: '',
  ageUnit: 'anos',
  sex: '',
  size: '',
  city: '',
  description: '',
  imageUrl: '',
  vaccinated: false,
  neutered: false,
};

const AGE_UNIT_OPTIONS = [
  { value: 'anos', label: 'Anos' },
  { value: 'meses', label: 'Meses' },
];

function toAgeInMonths(ageValue, ageUnit) {
  if (ageValue === '') return '';
  const age = Number(ageValue);
  return Math.round(ageUnit === 'anos' ? age * 12 : age);
}

function buildAnimal(values) {
  return {
    name: values.name.trim(),
    species: values.species,
    breed: values.breed.trim() || 'Não informada',
    ageMonths: toAgeInMonths(values.ageValue, values.ageUnit),
    sex: values.sex,
    size: values.size,
    city: values.city.trim(),
    description: values.description.trim(),
    imageUrl: values.imageUrl.trim(),
    vaccinated: values.vaccinated,
    neutered: values.neutered,
  };
}

export default function RegisterAnimalPage() {
  useDocumentTitle('Cadastrar animal');
  const navigate = useNavigate();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const previewAnimal = { id: 'preview', status: 'disponivel', ...buildAnimal(values) };
  const isDirty = JSON.stringify(values) !== JSON.stringify(INITIAL_VALUES);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));

    if (errors[name]) {
      setErrors((current) => {
        const { [name]: _removed, ...rest } = current;
        return rest;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    const validationErrors = validateAnimalForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setFeedback({
        type: 'error',
        title: 'Verifique o formulário',
        message: 'Alguns campos precisam ser corrigidos antes de enviar.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const newAnimal = await createAnimal(buildAnimal(values));
      navigate(`/animais/${newAnimal.id}`, {
        state: { successMessage: `${newAnimal.name} foi cadastrado e já está disponível para adoção.` },
      });
    } catch {
      setIsSubmitting(false);
      setFeedback({
        type: 'error',
        title: 'Erro ao cadastrar',
        message: 'Não foi possível salvar o cadastro. Tente novamente em instantes.',
      });
    }
  }

  function handleConfirmReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setIsResetModalOpen(false);
    setFeedback({ type: 'info', title: 'Formulário limpo', message: 'Todos os campos foram apagados.' });
  }

  return (
    <div className="register-page">
      <PageHeader
        icon="📝"
        title="Cadastrar animal"
        subtitle="Preencha as informações do animal que está disponível para adoção. Campos com * são obrigatórios."
      />

      <div className="register-page__layout">
        <form className="card-surface" onSubmit={handleSubmit} noValidate>
          {feedback && (
            <div className="register-page__feedback">
              <Alert type={feedback.type} title={feedback.title} onClose={() => setFeedback(null)}>
                {feedback.message}
              </Alert>
            </div>
          )}

          <div className="form-grid">
            <FormField label="Nome" name="name" value={values.name} onChange={handleChange} error={errors.name} placeholder="Ex.: Thor" required />
            <FormField label="Espécie" name="species" as="select" options={SPECIES_OPTIONS} value={values.species} onChange={handleChange} error={errors.species} required />
            <FormField label="Raça" name="breed" value={values.breed} onChange={handleChange} placeholder="Ex.: Vira-lata (SRD)" hint="Se não souber a raça, deixe em branco." />
            <div className="register-page__age">
              <FormField label="Idade" name="ageValue" type="number" min="0" value={values.ageValue} onChange={handleChange} error={errors.ageValue} placeholder="Ex.: 2" required />
              <FormField label="Unidade" name="ageUnit" as="select" placeholder="Unidade" options={AGE_UNIT_OPTIONS} value={values.ageUnit} onChange={handleChange} />
            </div>
            <FormField label="Sexo" name="sex" as="select" options={SEX_OPTIONS} value={values.sex} onChange={handleChange} error={errors.sex} required />
            <FormField label="Porte" name="size" as="select" options={SIZE_OPTIONS} value={values.size} onChange={handleChange} error={errors.size} hint="Pequeno: até 10 kg · Médio: 10 a 25 kg · Grande: acima de 25 kg" required />
            <FormField label="Cidade" name="city" value={values.city} onChange={handleChange} error={errors.city} placeholder="Ex.: São Paulo - SP" required />
            <FormField label="URL da foto" name="imageUrl" type="url" value={values.imageUrl} onChange={handleChange} error={errors.imageUrl} placeholder="https://..." hint="Opcional. Sem foto, exibimos um ícone da espécie." />
            <div className="form-grid__full">
              <FormField label="Descrição" name="description" as="textarea" value={values.description} onChange={handleChange} error={errors.description} placeholder="Conte sobre a personalidade, hábitos e cuidados do animal." required />
            </div>
            <FormField type="checkbox" label="Vacinado" name="vaccinated" checked={values.vaccinated} onChange={handleChange} />
            <FormField type="checkbox" label="Castrado" name="neutered" checked={values.neutered} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <Tooltip text="Apaga todos os campos preenchidos">
              <Button variant="ghost" onClick={() => setIsResetModalOpen(true)} disabled={!isDirty || isSubmitting}>
                Limpar
              </Button>
            </Tooltip>
            <Button type="submit" icon="💾" isLoading={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Cadastrar animal'}
            </Button>
          </div>
        </form>

        <aside className="register-page__preview" aria-label="Pré-visualização">
          <h2 className="register-page__preview-title">Pré-visualização</h2>
          <AnimalCard animal={previewAnimal} showActions={false} />
        </aside>
      </div>

      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Limpar formulário?"
        confirmLabel="Sim, limpar"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetModalOpen(false)}
      >
        <p>Todas as informações preenchidas serão perdidas. Essa ação não pode ser desfeita.</p>
      </ConfirmModal>
    </div>
  );
}
