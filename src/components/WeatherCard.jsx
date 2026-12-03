function WeatherCard({ title, value, unit, icon }) {
  return (
    <article className="weather-card">
      <span className="weather-icon">{icon}</span>

      <p>{title}</p>

      <h2>
        {value ?? "—"}
        {value != null && unit}
      </h2>
    </article>
  );
}

export default WeatherCard;