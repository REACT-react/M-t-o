import { useFavorites } from "../context/FavoritesContext";

function FavoriteButton({ city }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const active = isFavorite(city);

  return (
    <button
      type="button"
      className={`favorite-button ${active ? "is-favorite" : ""}`}
      onClick={() => toggleFavorite(city)}
      aria-pressed={active}
    >
      {active
        ? "★ Retirer des favoris"
        : "☆ Ajouter aux favoris"}
    </button>
  );
}

export default FavoriteButton;