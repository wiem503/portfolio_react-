import photo from "../assets/photo.jpg";

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-inner">
        <div className="hero-photo-wrap">
          <div className="hero-photo-inner">
            <img
              src={photo}
              alt="Wiem Chaabeni"
              onError={(e) => { e.target.style.display = "none"; e.target.parentNode.innerHTML = "👩‍💻"; }}
            />
          </div>
        </div>

        <div className="hero-badge">
          <span className="pulse">●</span> Disponible pour un stage d'été 2026
        </div>

        <h1>
          Wiem<br />
          <span className="gradient-text">Chaabeni</span>
        </h1>

        <p className="hero-sub">
          1ère année Cycle Ingénieur Informatique · ESPRIM Monastir<br />
          Passionnée par le Développement Web &amp; l'Intelligence Artificielle
        </p>

        <div className="hero-links">
          <a href="https://www.linkedin.com/in/chaabani-wiem" target="_blank" rel="noreferrer" className="btn btn-primary">
            💼 LinkedIn
          </a>
          <a href="https://github.com/wiem503" target="_blank" rel="noreferrer" className="btn btn-ghost">
            🐙 GitHub
          </a>
          <a href="mailto:wiemchaabeni11@gmail.com" className="btn btn-ghost">
            ✉️ Contact
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </div>
  );
}
