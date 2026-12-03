import { Link } from "react-router-dom";
import { popularCities } from "../data/popularCities";

function PopularCities() {
  return (
    <section className="popular-section">
      <h2>🌍 Explorer le monde</h2>

      <p>
        Découvrez la météo des grandes villes du monde.
      </p>

      <div className="popular-grid">
        {popularCities.map((city) => (
          <Link
            key={city.id}
            to={`/ville/${encodeURIComponent(city.name)}/${city.latitude}/${city.longitude}`}
            className="popular-card"
          >
            <span className="country-flag">
              {city.flag}
            </span>

            <h3>{city.name}</h3>

            <p>{city.country}</p>

            <span className="popular-link">
              Voir la météo →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default PopularCities;