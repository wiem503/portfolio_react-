import Tag from "./Tag";
import { SKILLS } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-label">Expertise</p>
      <h2 className="section-title">Compétences</h2>
      <p className="section-desc">
        Un éventail de technologies couvrant l'IA, le développement web, l'IoT et les réseaux.
      </p>

      <div className="skills-grid">
        {SKILLS.map((s) => (
          <div className="skill-card" key={s.cat}>
            <div className="skill-icon">{s.icon}</div>
            <div className="skill-cat">{s.cat}</div>
            <div className="skill-tags">
              {s.tags.map((t) => (
                <Tag key={t} text={t} color={s.color} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
