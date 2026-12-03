import { Link } from "react-router-dom";

import { useFavorites } from "../context/FavoritesContext";
import CityCard from "../components/CityCard";

function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <section className="favorites-page">
      <h1>⭐ Mes villes favorites</h1>

      <p>
        Retrouvez ici toutes vos villes enregistrées.
      </p>

      <p className="favorites-count">
        {favorites.length} ville(s) enregistrée(s)
      </p>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <span className="empty-icon">⭐</span>

          <h2>Aucune ville favorite</h2>

          <p>
            Recherchez une ville et ajoutez-la à vos favoris
            pour la retrouver ici.
          </p>

          <Link to="/" className="primary-link">
            Rechercher une ville
          </Link>
        </div>
      ) : (
        <div className="city-list">
          {favorites.map((city) => (
            <CityCard
              key={`${city.latitude}:${city.longitude}`}
              city={city}
              onRemove={removeFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;