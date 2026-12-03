import { getWeatherInfo } from "../utils/weatherCodes";

function ForecastCard({
  date,
  code,
  min,
  max,
  precipitation,
}) {
  const weather = getWeatherInfo(code);

  const formattedDate = new Date(
    `${date}T12:00:00Z`
  ).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

  return (
    <article className="forecast-card">
      <h3>{formattedDate}</h3>

      <span className="forecast-icon">
        {weather.icon}
      </span>

      <p className="forecast-description">
        {weather.label}
      </p>

      <div className="forecast-temperatures">
        <span className="temp-min">
          ↓ {min ?? "—"}°C
        </span>

        <span className="temp-max">
          ↑ {max ?? "—"}°C
        </span>
      </div>

      <p className="forecast-rain">
        💧 {precipitation ?? "—"}%
      </p>
    </article>
  );
}

export default ForecastCard;