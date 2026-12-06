function ComparisonSummary({
  city1,
  city2,
  weather1,
  weather2,
}) {
  function compare(value1, value2, unit, label) {
    if (
      !Number.isFinite(value1) ||
      !Number.isFinite(value2)
    ) {
      return "Données indisponibles.";
    }

    const difference = Math.abs(value1 - value2);

    if (difference < 0.05) {
      return `Les deux villes ont une ${label} identique.`;
    }

    const city = value1 > value2
      ? city1.name
      : city2.name;

    return `${city} a une ${label} supérieure de ${difference.toFixed(1)} ${unit}.`;
  }

  return (
    <section className="comparison-summary">
      <h2>Résumé de la comparaison</h2>

      <p>
        🌡️ {compare(
          weather1.temperature_2m,
          weather2.temperature_2m,
          "°C",
          "température"
        )}
      </p>

      <p>
        💧 {compare(
          weather1.relative_humidity_2m,
          weather2.relative_humidity_2m,
          "points",
          "humidité"
        )}
      </p>

      <p>
        💨 {compare(
          weather1.wind_speed_10m,
          weather2.wind_speed_10m,
          "km/h",
          "vitesse du vent"
        )}
      </p>
    </section>
  );
}

export default ComparisonSummary;