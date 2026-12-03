import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (query.trim().length >= 2) {
      onSearch(query.trim());
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="search"
        placeholder="Rechercher une ville..."
        aria-label="Nom de la ville"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        required
        minLength={2}
      />

      <button
        type="submit"
        disabled={query.trim().length < 2}
      >
        🔍 Rechercher
      </button>
    </form>
  );
}

export default SearchBar;