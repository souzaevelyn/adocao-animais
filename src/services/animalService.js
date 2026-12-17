/**
 * Simula a comunicação com um servidor.
 * Em vez de chamar uma API real, os dados são lidos de um arquivo JSON
 * (public/data/animals.json) e um pequeno atraso é aplicado para imitar a
 * latência de rede. Os cadastros e pedidos de adoção ficam no localStorage.
 */

const DATA_URL = `${import.meta.env.BASE_URL}data/animals.json`;
const SIMULATED_DELAY_MS = 800;

const STORAGE_KEYS = {
  registeredAnimals: 'adote-um-amigo:animais-cadastrados',
  adoptionRequests: 'adote-um-amigo:pedidos-adocao',
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? [];
  } catch {
    return [];
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export async function getAnimals() {
  await wait(SIMULATED_DELAY_MS);

  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error('Não foi possível carregar os animais. Tente novamente.');
  }

  const data = await response.json();
  return [...readStorage(STORAGE_KEYS.registeredAnimals), ...data.animals];
}

export async function getAnimalById(id) {
  const animals = await getAnimals();
  return animals.find((animal) => String(animal.id) === String(id)) ?? null;
}

export async function createAnimal(animalData) {
  await wait(SIMULATED_DELAY_MS);

  const newAnimal = {
    ...animalData,
    id: `novo-${Date.now()}`,
    status: 'disponivel',
    createdAt: new Date().toISOString(),
  };

  const registered = readStorage(STORAGE_KEYS.registeredAnimals);
  writeStorage(STORAGE_KEYS.registeredAnimals, [newAnimal, ...registered]);

  return newAnimal;
}

export async function sendAdoptionRequest(requestData) {
  await wait(SIMULATED_DELAY_MS);

  const request = {
    ...requestData,
    protocol: `ADT-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString(),
  };

  const requests = readStorage(STORAGE_KEYS.adoptionRequests);
  writeStorage(STORAGE_KEYS.adoptionRequests, [request, ...requests]);

  return request;
}
