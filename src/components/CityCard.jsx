import { Link } from "react-router-dom";

function CityCard({ city, onRemove }) {
  const cityUrl = `/ville/${encodeURIComponent(city.name)}/${city.latitude}/${city.longitude}`;

  return (
    <article className="city-card">
      <div className="city-info">
        <span className="city-icon">📍</span>

        <div>
          <h3>{city.name}</h3>

          <p>
            {[city.admin1, city.country]
              .filter(Boolean)
              .join(", ") ||
              `${Number(city.latitude).toFixed(2)}, ${Number(city.longitude).toFixed(2)}`}
          </p>
        </div>
      </div>

      <div className="city-actions">
        <Link to={cityUrl} className="city-link">
          Voir la météo →
        </Link>

        {onRemove && (
          <button
            type="button"
            className="remove-button"
            onClick={() => onRemove(city)}
            aria-label={`Supprimer ${city.name} des favoris`}
          >
            🗑️ Supprimer
          </button>
        )}
      </div>
    </article>
  );
}

export default CityCard;