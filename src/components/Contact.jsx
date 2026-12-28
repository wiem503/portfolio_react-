export default function Contact() {
  const cards = [
    { icon: "✉️", label: "Email",     value: "wiemchaabeni11@gmail.com",        href: "mailto:wiemchaabeni11@gmail.com" },
    { icon: "📞", label: "Téléphone", value: "+216 46 296 100",                  href: "tel:+21646296100" },
    { icon: "💼", label: "LinkedIn",  value: "linkedin.com/in/chaabani-wiem",    href: "https://www.linkedin.com/in/chaabani-wiem" },
    { icon: "🐙", label: "GitHub",    value: "github.com/wiem503",              href: "https://github.com/wiem503" },
  ];

  return (
    <section id="contact" className="section">
      <p className="section-label">Me Contacter</p>
      <h2 className="section-title">Contact</h2>
      <p className="section-desc">
        Je suis à la recherche d'un stage en cybersécurité, idéalement au sein d'un SOC.
        N'hésitez pas à me contacter !
      </p>

      <div className="contact-grid">
        {cards.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-icon">{c.icon}</span>
            <div>
              <div className="contact-label">{c.label}</div>
              <div className="contact-value">{c.value}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
