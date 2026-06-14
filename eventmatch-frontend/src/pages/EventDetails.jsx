import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '../components/Badge';
import Icon from '../components/Icon';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData } from '../utils/eventDisplay';

function EventDetails() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const { addReservation, categories, events, reservations, currentUser } = useEventmatch();
  const event = events.find((item) => item.id === eventId);

  if (!event) {
    return (
      <Panel title="Événement introuvable">
        <p className="empty-text">Cet événement n'existe pas encore dans la maquette.</p>
        <Link className="ghost-button inline-link" to="/utilisateur">
          Retour aux événements
        </Link>
      </Panel>
    );
  }

  const eventView = getEventCardData(event, categories);

  return (
    <div className="content-page">
      <div className="page-head user-page-head">
        <div>
          <h1>{eventView.title}</h1>
          <p>
            {eventView.date || 'Date à définir'} · {eventView.place || 'Lieu à définir'}
          </p>
        </div>
        <Badge tone={eventView.tone}>{eventView.label}</Badge>
      </div>

      <Panel title="Détails de l'événement">
        <div className="detail-grid">
          <div className={`event-visual event-${eventView.tone}`}>
            <Icon name={eventView.icon} size={48} />
          </div>
          <div className="detail-content">
            <h2>{eventView.title}</h2>
            <p>
              Cette page affiche uniquement les informations ajoutées dans l'application.
            </p>
            <div className="detail-meta">
              <span>
                <Icon name="calendar" size={14} />
                {eventView.date || 'Date à définir'}
              </span>
              <span>
                <Icon name="pin" size={14} />
                {eventView.place || 'Lieu à définir'}
              </span>
              <strong>{eventView.price}</strong>
            </div>
            <div className="detail-actions">
              {reservations.some(r => r.eventId === eventView.id && r.userId === currentUser?.id) ? (
                <button className="primary-button green" disabled>
                  <Icon name="check" size={15} />
                  Déjà réservé
                </button>
              ) : (
                <button
                  className="primary-button blue"
                  onClick={() => {
                    addReservation(eventView.id);
                    navigate('/utilisateur/reservations');
                  }}
                  type="button"
                >
                  <Icon name="ticket" size={15} />
                  Réserver
                </button>
              )}
              <Link className="ghost-button inline-link" to="/utilisateur">
                Retour
              </Link>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

export default EventDetails;
