import { useState } from "react";
import Tag from "./Tag";
import CatBadge from "./CatBadge";
import Modal from "./Modal";
import { PROJECTS } from "../data";

const FILTERS = [
  { key: "all",     label: "Tous" },
  { key: "security", label: "🛡️ Cybersécurité" },
  { key: "ia",      label: "🤖 IA" },
  { key: "web",     label: "🌐 Web" },
  { key: "iot",     label: "📡 IoT" },
  { key: "network", label: "🔌 Réseau" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [modal, setModal]   = useState(null);

  const visible = PROJECTS.filter((p) => filter === "all" || p.cat === filter);

  return (
    <>
      <section id="projects" style={{ padding: "96px 48px", maxWidth: 1120, margin: "0 auto" }}>
        <p className="section-label">Réalisations</p>
        <h2 className="section-title">Projets</h2>
        <p className="section-desc">
          Des projets en cybersécurité, réseaux, IA, développement web et IoT.
        </p>

        {/* Filter bar */}
        <div className="filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`filter-btn${filter === f.key ? " active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {visible.map((p) => (
            <div className="project-card" key={p.title} onClick={() => setModal(p)}>
              <div className="project-header">
                <span className="project-emoji">{p.emoji}</span>
                <CatBadge cat={p.cat} label={p.catLabel} />
              </div>

              <div className="project-body">
                <div className="project-title">
                  {p.video ? (
                    <a
                      href={p.video}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "inherit" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {p.title} ▶
                    </a>
                  ) : (
                    p.title
                  )}
                </div>
                <div className="project-desc">{p.desc}</div>

                <div className="project-techs">
                  {p.techs.map((t) => <Tag key={t} text={t} />)}
                </div>

                <div className="project-footer">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      🐙 GitHub
                    </a>
                  )}
                  {p.drive && (
                    <a
                      href={p.drive}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link project-link-drive"
                      onClick={(e) => e.stopPropagation()}
                    >
                      📁 Docs
                    </a>
                  )}
                  <button className="project-link project-link-ml" onClick={() => setModal(p)}>
                    Voir détails →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {modal && <Modal project={modal} onClose={() => setModal(null)} />}
    </>
  );
}
