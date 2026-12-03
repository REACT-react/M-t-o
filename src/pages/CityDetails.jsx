import { Link, useParams } from "react-router-dom";

import useFetch from "../hooks/useFetch";
import { getWeatherUrl } from "../services/weatherApi";
import { getWeatherInfo } from "../utils/weatherCodes";

import WeatherCard from "../components/WeatherCard";
import ForecastCard from "../components/ForecastCard";
import FavoriteButton from "../components/FavoriteButton";

function CityDetails() {
  const { name, latitude, longitude } = useParams();

  const lat = Number(latitude);
  const lon = Number(longitude);

  // Informations de la ville pour les favoris
  const city = {
    name,
    latitude: lat,
    longitude: lon,
  };

  // Verification des coordonnees
  const validCoordinates =
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    lat >= -90 &&
    lat <= 90 &&
    lon >= -180 &&
    lon <= 180;

  // Construction de l'URL de l'API
  const url = validCoordinates
    ? getWeatherUrl(lat, lon, true)
    : null;

  const { data, loading, error } = useFetch(url);

  const current = data?.current;
  const daily = data?.daily;

  const weather = getWeatherInfo(current?.weather_code);

  return (
    <section className="city-details">
      <Link to="/" className="back-link">
        ← Retour à l'accueil
      </Link>

      {/* Titre et bouton favoris */}
      <div className="city-details-header">
        <h1>📍 Météo à {name}</h1>

        {validCoordinates && !loading && !error && current && (
          <FavoriteButton city={city} />
        )}
      </div>

      {/* Coordonnees invalides */}
      {!validCoordinates && (
        <p className="error-message">
          Les coordonnées de cette ville sont invalides.
        </p>
      )}

      {/* Chargement */}
      {validCoordinates && loading && (
        <p>Chargement des données météorologiques...</p>
      )}

      {/* Gestion des erreurs */}
      {error && (
        <p className="error-message">
          Impossible de récupérer la météo : {error}
        </p>
      )}

      {/* Affichage de la meteo */}
      {validCoordinates && !loading && !error && current && (
        <>
          <div className="weather-hero">
            <span className="hero-weather-icon">
              {weather.icon}
            </span>

            <div>
              <p className="hero-label">
                Température actuelle
              </p>

              <h2>{current.temperature_2m ?? "—"}°C</h2>

              <p className="hero-description">
                {weather.label}
              </p>
            </div>
          </div>

          {/* Cartes meteo */}
          <div className="weather-grid">
            <WeatherCard
              title="Ressenti"
              value={current.apparent_temperature}
              unit="°C"
              icon="🧣"
            />

            <WeatherCard
              title="Humidité"
              value={current.relative_humidity_2m}
              unit="%"
              icon="💧"
            />

            <WeatherCard
              title="Vent"
              value={current.wind_speed_10m}
              unit=" km/h"
              icon="💨"
            />
          </div>

          {/* Previsions sur 7 jours */}
          {daily && (
            <section className="forecast-section">
              <h2>Prévisions sur 7 jours</h2>

              <div className="forecast-grid">
                {daily.time.map((date, index) => (
                  <ForecastCard
                    key={date}
                    date={date}
                    code={daily.weather_code[index]}
                    min={daily.temperature_2m_min[index]}
                    max={daily.temperature_2m_max[index]}
                    precipitation={
                      daily.precipitation_probability_max[index]
                    }
                  />
                ))}
              </div>

              <p className="weather-source">
                💧 Probabilité maximale de précipitations
                pour chaque journée.
              </p>
            </section>
          )}

          <p className="weather-source">
            Données météorologiques fournies par Open-Meteo.
          </p>
        </>
      )}
    </section>
  );
}

export default CityDetails;