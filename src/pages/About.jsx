const features = [
  {
    icon: "🔍",
    title: "Recherche de villes",
    description:
      "Trouvez une ville partout dans le monde grâce à notre moteur de recherche.",
  },
  {
    icon: "📅",
    title: "Prévisions météo",
    description:
      "Consultez les conditions actuelles et les prévisions sur 7 jours.",
  },
  {
    icon: "⭐",
    title: "Villes favorites",
    description:
      "Enregistrez vos villes préférées et retrouvez-les à tout moment.",
  },
  {
    icon: "⚖️",
    title: "Comparateur météo",
    description:
      "Comparez les températures, l'humidité et le vent de deux villes.",
  },
];

const technologies = [
  "React",
  "Vite",
  "React Router",
  "JavaScript",
  "CSS",
  "Context API",
  "localStorage",
  "GitHub",
];

const members = [
  {
    name: "Valentin Parade",
    role: "Développeur React",
  },
  {
    name: "Maxime NOEL",
    role: "Développeur React",
  },
];

function About() {
  return (
    <section className="about-page">

      {/* Presentation du projet */}
      <section className="about-banner">
        <span className="banner-label">
          PROJET ÉTUDIANT — REACT 2026
        </span>

        <h1>À propos du projet</h1>

        <p>
          Météo des villes est une application web
          développée dans le cadre de notre formation
          en développement web ReactJS.
        </p>

        <p>
          Notre objectif est de proposer une interface
          simple et intuitive pour découvrir, suivre
          et comparer la météo des villes du monde entier.
        </p>
      </section>

      {/* Fonctionnalites */}
      <section className="about-section">
        <h2>Nos fonctionnalités</h2>

        <div className="about-features-grid">
          {features.map((feature) => (
            <article
              className="about-feature-card"
              key={feature.title}
            >
              <span className="about-feature-icon">
                {feature.icon}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="about-section">
        <h2>Technologies utilisées</h2>

        <p>
          Notre application repose sur les technologies
          étudiées durant notre formation.
        </p>

        <div className="technology-list">
          {technologies.map((technology) => (
            <span
              className="technology-tag"
              key={technology}
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* API */}
      <section className="about-section">
        <h2>Notre source de données</h2>

        <article className="about-api-card">
          <span className="about-feature-icon">
            🌦️
          </span>

          <h3>Open-Meteo</h3>

          <p>
            Les données météorologiques de notre
            application sont fournies par Open-Meteo.
          </p>

          <p>
            Nous utilisons son API de géocodage pour
            rechercher les villes et son API de
            prévisions pour récupérer les informations
            météorologiques.
          </p>

          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-link"
          >
            Découvrir Open-Meteo ↗
          </a>
        </article>
      </section>

      {/* Equipe */}
      <section className="about-section">
        <h2>L'équipe de développement</h2>

        <div className="team-grid">
          {members.map((member) => (
            <article
              className="team-card"
              key={member.name}
            >
              <div className="team-avatar">
                👨💻
              </div>

              <h3>{member.name}</h3>

              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Depot GitHub */}
      <section className="about-github">
        <h2>Code source du projet</h2>

        <p>
          Retrouvez le code source et l'historique
          de nos contributions sur GitHub.
        </p>

        <a
          href="https://github.com/REACT-react/M-t-o"
          target="_blank"
          rel="noopener noreferrer"
          className="primary-link"
        >
          Voir le projet sur GitHub ↗
        </a>
      </section>

    </section>
  );
}

export default About;