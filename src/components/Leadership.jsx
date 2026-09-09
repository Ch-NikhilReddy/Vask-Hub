import ScrollReveal from "./ScrollReveal";

export default function Leadership({ team }) {
  return (
    <div className="leader-grid">
      {team.map((m, i) => (
        <ScrollReveal as="article" className="leader-card" key={m.name} delay={i * 100} y={28}>
          <span className={`avatar${m.accent ? "" : " avatar--ink"}`} aria-hidden="true">
            {m.initials || m.name.charAt(0)}
          </span>
          <div>
            <h3>{m.name}</h3>
            <p className="role">{m.role}</p>
            <p>{m.bio}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}