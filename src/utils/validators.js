const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || digits.length === 11;
}

export function isValidUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateAnimalForm(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Informe um nome com pelo menos 2 letras.';
  }
  if (!values.species) {
    errors.species = 'Selecione a espécie.';
  }
  const age = Number(values.ageValue);
  if (values.ageValue === '' || Number.isNaN(age) || age < 0) {
    errors.ageValue = 'Informe uma idade válida.';
  } else if (values.ageUnit === 'anos' && age > 30) {
    errors.ageValue = 'A idade máxima é 30 anos.';
  }
  if (!values.sex) {
    errors.sex = 'Selecione o sexo.';
  }
  if (!values.size) {
    errors.size = 'Selecione o porte.';
  }
  if (values.city.trim().length < 3) {
    errors.city = 'Informe a cidade onde o animal está.';
  }
  if (values.description.trim().length < 20) {
    errors.description = 'Descreva o animal com pelo menos 20 caracteres.';
  }
  if (values.imageUrl && !isValidUrl(values.imageUrl)) {
    errors.imageUrl = 'Informe uma URL válida (http ou https).';
  }

  return errors;
}

export function validateAdoptionForm(values) {
  const errors = {};

  if (!values.animalId) {
    errors.animalId = 'Escolha o animal que deseja adotar.';
  }
  if (values.fullName.trim().split(' ').filter(Boolean).length < 2) {
    errors.fullName = 'Informe seu nome completo.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Informe um e-mail válido.';
  }
  if (!isValidPhone(values.phone)) {
    errors.phone = 'Informe um telefone com DDD (10 ou 11 dígitos).';
  }
  if (!values.housing) {
    errors.housing = 'Selecione o tipo de moradia.';
  }
  if (values.reason.trim().length < 20) {
    errors.reason = 'Conte um pouco mais (mínimo de 20 caracteres).';
  }
  if (!values.acceptTerms) {
    errors.acceptTerms = 'É necessário aceitar o termo de responsabilidade.';
  }

  return errors;
}
