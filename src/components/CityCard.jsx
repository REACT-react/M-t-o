import { Link } from "react-router-dom";

function CityCard({ city }) {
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
              .join(", ")}
          </p>
        </div>
      </div>

      <Link to={cityUrl} className="city-link">
        Voir la météo →
      </Link>
    </article>
  );
}

export default CityCard;