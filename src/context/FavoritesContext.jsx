import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext(null);

const STORAGE_KEY = "meteo-favorites";

function getCityId(city) {
  return `${Number(city.latitude)}:${Number(city.longitude)}`;
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error("Erreur de sauvegarde :", error);
    }
  }, [favorites]);

  function isFavorite(city) {
    return favorites.some(
      (favorite) => getCityId(favorite) === getCityId(city)
    );
  }

  function addFavorite(city) {
    setFavorites((previous) => {
      const exists = previous.some(
        (favorite) => getCityId(favorite) === getCityId(city)
      );

      if (exists) {
        return previous;
      }

      return [...previous, city];
    });
  }

  function removeFavorite(city) {
    setFavorites((previous) =>
      previous.filter(
        (favorite) => getCityId(favorite) !== getCityId(city)
      )
    );
  }

  function toggleFavorite(city) {
    setFavorites((previous) => {
      const exists = previous.some(
        (favorite) => getCityId(favorite) === getCityId(city)
      );

      if (exists) {
        return previous.filter(
          (favorite) => getCityId(favorite) !== getCityId(city)
        );
      }

      return [...previous, city];
    });
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite,
        addFavorite,
        removeFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites doit être utilisé dans FavoritesProvider"
    );
  }

  return context;
}