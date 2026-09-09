import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";
import { serviceIcons, IconArrow, IconCheck } from "./Icons";

export default function ServiceCard({ service, index = 0 }) {
  const Icon = serviceIcons[service.icon] || serviceIcons.web;

  return (
    <ScrollReveal as="article" className="service-card" delay={(index % 2) * 80} y={36}>
      <span className="icon-chip">
        <Icon />
      </span>
      <h3>{service.title}</h3>
      <p>{service.tagline}</p>
      <ul className="chip-list">
        {(service.features || []).slice(0, 2).map((f) => (
          <li key={f}>
            <IconCheck size={17} />
            {f}
          </li>
        ))}
      </ul>
      <div className="card-foot">
        <Link className="card-link" to={`/services#${service.slug}`}>
          Learn more <IconArrow size={16} />
        </Link>
        <span className="delivery-badge">{service.deliveryBadge}</span>
      </div>
    </ScrollReveal>
  );
}