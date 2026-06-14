import Badge from './Badge';
import Icon from './Icon';

function EventCard({ event, liked, onLike, onOpen, index }) {
  const openWithKeyboard = (keyboardEvent) => {
    if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
      keyboardEvent.preventDefault();
      onOpen();
    }
  };

  return (
    <article
      className="event-card"
      onClick={onOpen}
      onKeyDown={openWithKeyboard}
      role="button"
      style={{ animationDelay: `${index * 0.06}s` }}
      tabIndex={0}
    >
      <div className={`event-visual event-${event.tone}`}>
        <Icon name={event.icon} size={38} />
      </div>
      <div className="event-body">
        <Badge tone={event.tone}>{event.label}</Badge>
        <button
          className={`like-button ${liked ? 'liked' : ''}`}
          onClick={(clickEvent) => {
            clickEvent.stopPropagation();
            onLike(event.id);
          }}
          aria-label={`Ajouter ${event.title} aux favoris`}
          type="button"
        >
          <Icon name="heart" size={16} />
        </button>
        <h3>{event.title}</h3>
        <p className="event-meta">
          <Icon name="calendar" size={13} />
          {event.date}
        </p>
        <p className="event-meta">
          <Icon name="pin" size={13} />
          {event.place}
        </p>
        <p className={`event-price ${event.price === 'Gratuit' ? 'free' : ''}`}>{event.price}</p>
      </div>
    </article>
  );
}

export default EventCard;
