import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Navbar() {
  const { favorites } = useFavorites();

  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        🌤️ Météo des villes
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" end>
          Accueil
        </NavLink>

        <NavLink to="/favoris">
          Favoris
          {favorites.length > 0 && (
            <span className="favorite-count">
              {favorites.length}
            </span>
          )}
        </NavLink>

        <NavLink to="/comparateur">
          Comparateur
        </NavLink>

        <NavLink to="/apropos">
          À propos
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;