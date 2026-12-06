import { useState } from "react";

import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import { getWeatherUrl } from "../services/weatherApi";
import { popularCities } from "../data/popularCities";

import ComparisonCard from "../components/ComparisonCard";
import ComparisonSummary from "../components/ComparisonSummary";

function getCityKey(city) {
  return `${Number(city.latitude)}:${Number(city.longitude)}`;
}

function Comparator() {
  const { favorites } = useFavorites();

  // Regroupement des villes populaires et favorites
  const cities = Array.from(
    new Map(
      [...popularCities, ...favorites].map((city) => [
        getCityKey(city),
        city,
      ])
    ).values()
  );

  // Villes selectionnees par defaut
  const [selected1, setSelected1] = useState(
    getCityKey(popularCities[0])
  );

  const [selected2, setSelected2] = useState(
    getCityKey(popularCities[2])
  );

  const city1 =
    cities.find(
      (city) => getCityKey(city) === selected1
    ) || popularCities[0];

  const city2 =
    cities.find(
      (city) => getCityKey(city) === selected2
    ) || popularCities[2];

  const url1 = getWeatherUrl(
    city1.latitude,
    city1.longitude
  );

  const url2 = getWeatherUrl(
    city2.latitude,
    city2.longitude
  );

  const {
    data: data1,
    loading: loading1,
    error: error1,
  } = useFetch(url1);

  const {
    data: data2,
    loading: loading2,
    error: error2,
  } = useFetch(url2);

  const sameCity =
    getCityKey(city1) === getCityKey(city2);

  return (
    <section className="comparator-page">
      <h1>⚖️ Comparateur météo</h1>

      <p>
        Comparez les conditions météorologiques
        de deux villes.
      </p>

      <div className="comparison-grid">
        <div className="comparison-column">
          <label htmlFor="city1">
            Première ville
          </label>

          <select
            id="city1"
            value={getCityKey(city1)}
            onChange={(event) =>
              setSelected1(event.target.value)
            }
          >
            {cities.map((city) => (
              <option
                key={getCityKey(city)}
                value={getCityKey(city)}
              >
                {city.name}
                {city.country
                  ? ` — ${city.country}`
                  : ""}
              </option>
            ))}
          </select>

          <ComparisonCard
            city={city1}
            data={data1}
            loading={loading1}
            error={error1}
          />
        </div>

        <div className="comparison-column">
          <label htmlFor="city2">
            Deuxième ville
          </label>

          <select
            id="city2"
            value={getCityKey(city2)}
            onChange={(event) =>
              setSelected2(event.target.value)
            }
          >
            {cities.map((city) => (
              <option
                key={getCityKey(city)}
                value={getCityKey(city)}
              >
                {city.name}
                {city.country
                  ? ` — ${city.country}`
                  : ""}
              </option>
            ))}
          </select>

          <ComparisonCard
            city={city2}
            data={data2}
            loading={loading2}
            error={error2}
          />
        </div>
      </div>

      {sameCity && (
        <p className="comparison-warning">
          Sélectionnez deux villes différentes
          pour effectuer une comparaison.
        </p>
      )}

      {!sameCity &&
        !loading1 &&
        !loading2 &&
        !error1 &&
        !error2 &&
        data1?.current &&
        data2?.current && (
          <ComparisonSummary
            city1={city1}
            city2={city2}
            weather1={data1.current}
            weather2={data2.current}
          />
        )}

      <p className="weather-source">
        Données météorologiques fournies par Open-Meteo.
      </p>
    </section>
  );
}

export default Comparator;