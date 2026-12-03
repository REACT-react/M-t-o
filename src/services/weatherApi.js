const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export function getWeatherUrl(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "wind_speed_10m",
      "weather_code",
    ].join(","),
    timezone: "auto",
  });

  return `${BASE_URL}?${params.toString()}`;
}