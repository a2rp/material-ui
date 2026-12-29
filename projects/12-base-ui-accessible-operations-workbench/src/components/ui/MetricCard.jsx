// MetricCard.jsx: Reuses one compact summary layout for derived queue counts.
const MetricCard = ({ label, value, detail, icon: Icon, tone = "green" }) => (
  <article className="metric-card">
    <span className={`metric-icon tone-${tone}`}>
      <Icon aria-hidden="true" />
    </span>
    <div className="metric-copy">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  </article>
);

export default MetricCard;
