import useFetch from "../hooks/useFetch";
import { getWeatherUrl } from "../services/weatherApi";
import WeatherCard from "../components/WeatherCard";

function Home() {
  const url = getWeatherUrl(48.8566, 2.3522);

  const { data, loading, error } = useFetch(url);

  return (
    <section>
      <h1>Quelle météo dans votre ville ?</h1>

      <p>
        Consultez les prévisions météo partout dans le monde.
      </p>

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