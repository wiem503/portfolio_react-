import { EDUCATION } from "../data";

export default function Education() {
  return (
    <section id="education" className="section">
      <p className="section-label">Parcours</p>
      <h2 className="section-title">Formation et expériences</h2>

      <div className="timeline">
        {EDUCATION.map((e) => (
          <div className="timeline-item" key={e.title}>
            <div className="timeline-dot" />
            <div className="timeline-date">{e.date}</div>
            <div className="timeline-title">{e.title}</div>
            <div className="timeline-sub">{e.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
