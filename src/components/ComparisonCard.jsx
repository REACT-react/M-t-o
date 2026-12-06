import { getWeatherInfo } from "../utils/weatherCodes";

function ComparisonCard({ city, data, loading, error }) {
  const current = data?.current;
  const weather = getWeatherInfo(current?.weather_code);

  return (
    <article className="comparison-card">
      <h2>{city.name}</h2>

      {city.country && <p>{city.country}</p>}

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
          <span className="comparison-icon">
            {weather.icon}
          </span>

          <h3 className="comparison-temperature">
            {current.temperature_2m ?? "—"}°C
          </h3>

          <p>{weather.label}</p>

          <div className="comparison-stats">
            <div className="comparison-stat">
              <span>🧣 Ressenti</span>
              <strong>
                {current.apparent_temperature ?? "—"}°C
              </strong>
            </div>

            <div className="comparison-stat">
              <span>💧 Humidité</span>
              <strong>
                {current.relative_humidity_2m ?? "—"}%
              </strong>
            </div>

            <div className="comparison-stat">
              <span>💨 Vent</span>
              <strong>
                {current.wind_speed_10m ?? "—"} km/h
              </strong>
            </div>
          </div>
        </>
      )}
    </article>
  );
}

export default ComparisonCard;