import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="not-found-content">

        <div className="not-found-icon">
          🌧️
        </div>

        <span className="not-found-code">
          404
        </span>

        <h1>Page introuvable</h1>

        <p>
          Il semblerait que cette page se soit
          perdue dans les nuages.
        </p>

        <p>
          La page que vous recherchez n'existe pas
          ou a été déplacée.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home">
            🏠 Retour à l'accueil
          </Link>

          <Link
            to="/favoris"
            className="not-found-favorites"
          >
            ☆ Mes favoris
          </Link>
        </div>

      </div>
    </section>
  );
}

export default NotFound;