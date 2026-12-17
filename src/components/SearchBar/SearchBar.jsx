import { useState } from 'react';
import Button from '../Button/Button';
import Tooltip from '../Tooltip/Tooltip';
import './SearchBar.css';

export default function SearchBar({ value = '', onSearch, placeholder = 'Buscar...' }) {
  const [term, setTerm] = useState(value);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(term.trim());
  }

  function handleClear() {
    setTerm('');
    onSearch('');
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        className="search-bar__input"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {term && (
        <Tooltip text="Limpar busca">
          <button type="button" className="search-bar__clear" onClick={handleClear} aria-label="Limpar busca">
            ×
          </button>
        </Tooltip>
      )}
      <Tooltip text="Pesquisar por nome, raça ou cidade">
        <Button type="submit" size="sm">Buscar</Button>
      </Tooltip>
    </form>
  );
}
