import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        🌤️ Météo des villes
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/favoris">Favoris</NavLink>
        <NavLink to="/comparateur">Comparateur</NavLink>
        <NavLink to="/apropos">À propos</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;