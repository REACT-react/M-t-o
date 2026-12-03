# Architecture des composants

## Arbre des composants React

```text
main.jsx
└── StrictMode
    └── BrowserRouter
        └── FavoritesProvider
            └── App
                └── Layout
                    ├── Navbar
                    ├── Outlet
                    │   ├── Home
                    │   │   ├── SearchBar
                    │   │   ├── CityCard
                    │   │   ├── WeatherCard
                    │   │   └── PopularCities
                    │   ├── CityDetails
                    │   │   ├── FavoriteButton
                    │   │   ├── WeatherCard
                    │   │   └── ForecastCard
                    │   ├── Favorites
                    │   │   └── CityCard
                    │   ├── Comparator
                    │   ├── About
                    │   └── NotFound
                    └── footer
```

## Composants reutilisables

| Composant | Role |
|---|---|
| Layout | Structure commune des pages |
| Navbar | Navigation principale |
| SearchBar | Formulaire controle |
| CityCard | Affichage d'une ville |
| WeatherCard | Affichage d'une mesure meteo |
| ForecastCard | Previsions d'une journee |
| FavoriteButton | Ajout et retrait des favoris |
| PopularCities | Raccourcis vers les grandes villes |

## Hook personnalise

useFetch.js :

- Recupere les donnees des API.
- Gere le chargement.
- Gere les erreurs.
- Annule les requetes devenues inutiles.

## Etat partage

FavoritesContext.jsx :

- Partage les villes favorites entre les pages.
- Permet l'ajout et la suppression.
- Evite les doublons ayant les memes coordonnees.
- Sauvegarde les donnees dans localStorage.

## Services et utilitaires

- weatherApi.js : construction des URL des API.
- weatherCodes.js : conversion des codes meteorologiques.
- popularCities.js : liste des villes populaires.

## Technologies

- React
- Vite
- React Router DOM
- Context API
- LocalStorage
- Open-Meteo
- CSS
- Git et GitHub