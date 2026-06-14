import Icon from './Icon';

function StatCard({ icon, tone, value, label, trend }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon stat-${tone}`}>
        <Icon name={icon} size={19} />
      </div>
      <strong>{value}</strong>
      <span>{label}</span>
      <p>
        <Icon name="trend" size={12} />
        {trend}
      </p>
    </article>
  );
}

export default StatCard;
