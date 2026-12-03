import { useState } from "react";
import useFetch from "../hooks/useFetch";

import {
  getWeatherUrl,
  getSearchUrl,
} from "../services/weatherApi";

import WeatherCard from "../components/WeatherCard";
import SearchBar from "../components/SearchBar";
import CityCard from "../components/CityCard";

function Home() {
  const [search, setSearch] = useState("");

  // Meteo de Paris par defaut
  const weatherUrl = getWeatherUrl(48.8566, 2.3522);

  const { data, loading, error } = useFetch(weatherUrl);

  // Recherche de villes
  const searchUrl = search ? getSearchUrl(search) : null;

  const {
    data: searchData,
    loading: searchLoading,
    error: searchError,
  } = useFetch(searchUrl);

  const cities = searchData?.results || [];

  return (
    <section>
      <h1>Quelle météo dans votre ville ?</h1>

      <p>
        Consultez les prévisions météo partout dans le monde.
      </p>

      <SearchBar onSearch={setSearch} />

      {search && (
        <section className="search-results">
          <h2>Résultats pour « {search} »</h2>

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

      <section className="current-weather">
        <h2>📍 Météo actuelle à Paris</h2>

        {loading && <p>Chargement de la météo...</p>}

        {error && (
          <p className="error-message">
            Impossible de récupérer la météo : {error}
          </p>
        )}

        {!loading && !error && data?.current && (
          <div className="weather-grid">
            <WeatherCard
              title="Température"
              value={data.current.temperature_2m}
              unit="°C"
              icon="🌡️"
            />

            <WeatherCard
              title="Humidité"
              value={data.current.relative_humidity_2m}
              unit="%"
              icon="💧"
            />

            <WeatherCard
              title="Ressenti"
              value={data.current.apparent_temperature}
              unit="°C"
              icon="🧣"
            />

            <WeatherCard
              title="Vent"
              value={data.current.wind_speed_10m}
              unit=" km/h"
              icon="💨"
            />
          </div>
        )}

        <p className="weather-source">
          Données météorologiques fournies par Open-Meteo.
        </p>
      </section>
    </section>
  );
}

export default Home;