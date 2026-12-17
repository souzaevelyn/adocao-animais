import './InfoList.css';

export default function InfoList({ items }) {
  return (
    <dl className="info-list">
      {items.map((item) => (
        <InfoListItem key={item.label} {...item} />
      ))}
    </dl>
  );
}

export function InfoListItem({ icon, label, value }) {
  return (
    <div className="info-list__item">
      <dt className="info-list__label">
        {icon && <span aria-hidden="true">{icon}</span>} {label}
      </dt>
      <dd className="info-list__value">{value}</dd>
    </div>
  );
}
