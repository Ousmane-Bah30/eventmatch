import Icon from './Icon';

function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <Icon name="sparkles" size={20} />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}

export default EmptyState;
