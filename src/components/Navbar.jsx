export default function Navbar() {
  return (
    <nav className="nav">
      <span className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        WC.
      </span>
      <div className="nav-links">
        <a href="#skills">Compétences</a>
        <a href="#projects">Projets</a>
        <a href="#education">Formation</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}
