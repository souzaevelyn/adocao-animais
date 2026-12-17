import { useState } from 'react';
import { SPECIES_EMOJI } from '../../constants/animalOptions';
import './AnimalAvatar.css';

const SPECIES_CLASS = {
  Cachorro: 'dog',
  Gato: 'cat',
  Coelho: 'rabbit',
  Pássaro: 'bird',
};

export default function AnimalAvatar({ name, species, imageUrl, size = 'md' }) {
  const [failedImageUrl, setFailedImageUrl] = useState(null);

  const showImage = imageUrl && failedImageUrl !== imageUrl;
  const speciesClass = SPECIES_CLASS[species] ?? 'default';

  return (
    <div className={`animal-avatar animal-avatar--${size} animal-avatar--${speciesClass}`}>
      {showImage ? (
        <img
          src={imageUrl}
          alt={`Foto de ${name}`}
          className="animal-avatar__image"
          onError={() => setFailedImageUrl(imageUrl)}
        />
      ) : (
        <span className="animal-avatar__emoji" role="img" aria-label={species || 'Animal'}>
          {SPECIES_EMOJI[species] ?? '🐾'}
        </span>
      )}
    </div>
  );
}
