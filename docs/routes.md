# Tableau des routes

| Route | Composant | Description |
|---|---|---|
| / | Home | Accueil, recherche et meteo de Paris |
| /ville/:name/:latitude/:longitude | CityDetails | Meteo detaillee et previsions |
| /favoris | Favorites | Gestion des villes favorites |
| /comparateur | Comparator | Comparaison meteorologique |
| /apropos | About | Presentation du projet |
| * | NotFound | Gestion des URL inexistantes |

## Parametres dynamiques

La route /ville/:name/:latitude/:longitude contient :

- name : nom de la ville.
- latitude : latitude de la ville.
- longitude : longitude de la ville.

Ces parametres sont recuperes avec useParams().

## Navigation

React Router assure la navigation entre les pages.

Le composant Layout contient la Navbar, le contenu
dynamique affiche par Outlet et le footer.

Les liens du menu utilisent NavLink pour identifier
la page active.