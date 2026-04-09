import Tag from "./Tag";
import CatBadge from "./CatBadge";

export default function Modal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>

        <span className="modal-emoji">{project.emoji}</span>
        <div className="modal-title">{project.title}</div>

        <div style={{ marginBottom: 16 }}>
          <CatBadge cat={project.cat} label={project.catLabel} />
        </div>

        <p className="section-label">Objectif</p>
        <p className="modal-desc">{project.fullDesc}</p>

        <p className="section-label" style={{ marginTop: 20 }}>Technologies</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
          {project.techs.map((t) => <Tag key={t} text={t} />)}
        </div>

        <p className="section-label" style={{ marginTop: 20 }}>Compétences développées</p>
        <ul className="modal-skills-list">
          {project.skills.map((s) => <li key={s}>{s}</li>)}
        </ul>

        <div className="modal-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              🐙 GitHub
            </a>
          )}
          {project.drive && (
            <a href={project.drive} target="_blank" rel="noreferrer" className="btn btn-drive">
              📁 Vidéos & Docs
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
              🚀 Démo live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
