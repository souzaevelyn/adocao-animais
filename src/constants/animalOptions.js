export const SPECIES_OPTIONS = ['Cachorro', 'Gato', 'Coelho', 'Pássaro'];

export const SPECIES_EMOJI = {
  Cachorro: '🐶',
  Gato: '🐱',
  Coelho: '🐰',
  Pássaro: '🐦',
};

export const AGE_RANGES = [
  { value: 'filhote', label: 'Filhote (até 1 ano)', minMonths: 0, maxMonths: 12 },
  { value: 'jovem', label: 'Jovem (1 a 3 anos)', minMonths: 12, maxMonths: 36 },
  { value: 'adulto', label: 'Adulto (3 a 8 anos)', minMonths: 36, maxMonths: 96 },
  { value: 'idoso', label: 'Idoso (mais de 8 anos)', minMonths: 96, maxMonths: Infinity },
];

export const SEX_OPTIONS = ['Macho', 'Fêmea'];

export const SIZE_OPTIONS = ['Pequeno', 'Médio', 'Grande'];

export const HOUSING_OPTIONS = ['Casa com quintal', 'Casa sem quintal', 'Apartamento', 'Chácara / Sítio'];

export const ANIMAL_STATUS = {
  AVAILABLE: 'disponivel',
  ADOPTED: 'adotado',
};
