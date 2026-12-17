import { AGE_RANGES } from '../constants/animalOptions';

export function formatAge(ageMonths) {
  const months = Number(ageMonths);
  if (months < 12) {
    return `${months} ${months === 1 ? 'mês' : 'meses'}`;
  }
  const years = Math.floor(months / 12);
  return `${years} ${years === 1 ? 'ano' : 'anos'}`;
}

export function getAgeRange(ageMonths) {
  return AGE_RANGES.find(
    (range) => ageMonths >= range.minMonths && ageMonths < range.maxMonths,
  );
}
