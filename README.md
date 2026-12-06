# 🌤️ Météo des villes

Application web développée dans le cadre du projet final
de développement web ReactJS — 2026.

## 🌐 Application en ligne

https://m-t-o-tau.vercel.app

## 👥 Membres du groupe

- Valentin Parade
- Maxime NOEL

## 📖 Présentation du projet

Météo des villes est une application permettant de consulter,
suivre et comparer les conditions météorologiques des villes
du monde entier.

Les données sont récupérées depuis les API Open-Meteo.

## ✨ Fonctionnalités

- Recherche de villes dans le monde entier.
- Consultation de la météo actuelle.
- Prévisions météorologiques sur 7 jours.
- Affichage des températures minimales et maximales.
- Affichage de l'humidité, du ressenti et du vent.
- Gestion des villes favorites.
- Sauvegarde des favoris avec localStorage.
- Comparaison météorologique entre deux villes.
- Raccourcis vers six villes populaires.
- Interface responsive.
- Page 404 personnalisée.

## 🛠️ Technologies utilisées

- React
- Vite
- JavaScript
- React Router DOM
- Context API
- CSS
- localStorage
- Git et GitHub
- Vercel

## 🌦️ API utilisées

### Open-Meteo Forecast API

Récupération des conditions météorologiques actuelles
et des prévisions sur 7 jours.

https://api.open-meteo.com/v1/forecast

### Open-Meteo Geocoding API

Recherche de villes et récupération de leurs coordonnées GPS.

https://geocoding-api.open-meteo.com/v1/search

Documentation officielle : https://open-meteo.com/

## 🚀 Installation locale

Prérequis : Node.js, npm et Git.

Cloner le dépôt :

```bash
git clone https://github.com/REACT-react/M-t-o.git
cd M-t-o
```

Installer les dépendances :

```bash
npm install
```

Lancer le serveur de développement :

```bash
npm run dev
```

Ouvrir http://localhost:5173

## 📦 Compilation de production

```bash
npm run build
```

Les fichiers de production sont générés dans le dossier dist.

Pour prévisualiser la version compilée :

```bash
npm run preview
```

## 📁 Architecture du projet

```text
meteo-villes/
├── docs/
│   ├── maquettes.md
│   ├── routes.md
│   └── composants.md
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

## 🧭 Routes de l'application

| Route | Page |
|---|---|
| `/` | Accueil |
| `/ville/:name/:latitude/:longitude` | Fiche météo |
| `/favoris` | Villes favorites |
| `/comparateur` | Comparateur météo |
| `/apropos` | À propos |
| `*` | Page 404 |

## ⚙️ Fonctionnement technique

### Hook personnalisé useFetch

Le hook useFetch permet de récupérer les données des API,
de gérer les états de chargement et les erreurs, et
d'annuler les requêtes devenues inutiles.

### État partagé

FavoritesContext permet de partager les villes favorites
entre les différents composants et les différentes pages.

Les favoris sont sauvegardés dans localStorage pour être
conservés après le rechargement du navigateur.

### Navigation

React Router assure la navigation entre les pages.
Le Layout commun contient la barre de navigation,
le contenu dynamique et le pied de page.

## 📚 Documentation

- [Maquettes des pages](docs/maquettes.md)
- [Tableau des routes](docs/routes.md)
- [Arbre des composants](docs/composants.md)

## ☁️ Déploiement

L'application est hébergée sur Vercel.

Le fichier vercel.json permet de gérer correctement
les routes React Router lors du rechargement des pages.

## 🔗 Dépôt GitHub

https://github.com/REACT-react/M-t-o

## 🙏 Crédits

Données météorologiques fournies par Open-Meteo.

Projet étudiant réalisé dans le cadre de la formation
en développement web ReactJS — 2026.
