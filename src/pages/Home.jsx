import { useState } from "react";
import { Link } from "react-router-dom";

import useFetch from "../hooks/useFetch";

import {
  getWeatherUrl,
  getSearchUrl,
} from "../services/weatherApi";

import { getWeatherInfo } from "../utils/weatherCodes";

import WeatherCard from "../components/WeatherCard";
import SearchBar from "../components/SearchBar";
import CityCard from "../components/CityCard";
import PopularCities from "../components/PopularCities";

function Home() {
  const [search, setSearch] = useState("");

  // Meteo de Paris par defaut
  const weatherUrl = getWeatherUrl(48.8566, 2.3522);

  const { data, loading, error } = useFetch(weatherUrl);

  const current = data?.current;
  const weather = getWeatherInfo(current?.weather_code);

  // Recherche de villes
  const searchUrl = search ? getSearchUrl(search) : null;

  const {
    data: searchData,
    loading: searchLoading,
    error: searchError,
  } = useFetch(searchUrl);

  const cities = searchData?.results || [];

  return (
    <section className="home-page">

      {/* Presentation et recherche */}
      <section className="home-banner">
        <span className="banner-label">
          VOTRE MÉTÉO AU QUOTIDIEN
        </span>

        <h1>Le monde à portée de météo.</h1>

        <p>
          Explorez les conditions et les prévisions
          météorologiques de vos villes préférées.
        </p>

        <SearchBar onSearch={setSearch} />
      </section>

      {/* Resultats de recherche */}
      {search && (
        <section className="search-results">
          <div className="results-header">
            <h2>Résultats pour « {search} »</h2>

            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ✕ Fermer les résultats
            </button>
          </div>

          {searchLoading && (
            <p>Recherche en cours...</p>
          )}

          {searchError && (
            <p className="error-message">
              Erreur : {searchError}
            </p>
          )}

          {!searchLoading &&
            !searchError &&
            searchData &&
            cities.length === 0 && (
              <p>Aucune ville trouvée.</p>
            )}

          {!searchLoading && !searchError && (
            <div className="city-list">
              {cities.map((city) => (
                <CityCard key={city.id} city={city} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Meteo actuelle de Paris */}
      <section className="current-weather">
        <h2>📍 Météo actuelle à Paris</h2>

        {loading && (
          <p>Chargement de la météo...</p>
        )}

        {error && (
          <p className="error-message">
            Impossible de récupérer la météo : {error}
          </p>
        )}

        {!loading && !error && current && (
          <>
            <div className="home-weather-summary">
              <div className="home-weather-main">
                <span className="home-weather-icon">
                  {weather.icon}
                </span>

                <div>
                  <h2>
                    {current.temperature_2m ?? "—"}°C
                  </h2>

                  <p>{weather.label}</p>
                </div>
              </div>

              <Link
                to="/ville/Paris/48.8566/2.3522"
                className="forecast-link"
              >
                Prévisions sur 7 jours →
              </Link>
            </div>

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
          </>
        )}

        <p className="weather-source">
          Données météorologiques fournies par Open-Meteo.
        </p>
      </section>

      {/* Villes populaires */}
      <PopularCities />

    </section>
  );
}

export default Home;