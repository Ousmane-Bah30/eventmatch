import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData } from '../utils/eventDisplay';

function EventValidationPage() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const [searchParams] = useSearchParams();
  const { categories, events, updateEventStatus } = useEventmatch();
  const event = events.find((item) => item.id === eventId);
  const decision = searchParams.get('decision');

  if (!event) {
    return (
      <div className="content-page">
        <Panel title="Événement introuvable">
          <EmptyState title="Aucune donnée" message="Cet événement n'existe pas ou a été supprimé." />
        </Panel>
      </div>
    );
  }

  const eventView = getEventCardData(event, categories);

  const decide = (status) => {
    updateEventStatus(event.id, status);
    navigate('/admin/evenements');
  };

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Validation d'événement</h1>
          <p>{decision ? `Décision demandée : ${decision}` : 'Vérifiez les informations avant publication.'}</p>
        </div>
        <Badge tone={eventView.tone}>{event.status}</Badge>
      </div>

      <Panel title={event.title}>
        <div className="detail-content">
          <div className="detail-meta">
            <span>
              <Icon name={eventView.icon} size={14} />
              {eventView.label}
            </span>
            <span>
              <Icon name="calendar" size={14} />
              {event.date || 'Date à définir'}
            </span>
            <span>
              <Icon name="pin" size={14} />
              {event.place || 'Lieu à définir'}
            </span>
            <strong>{event.price}</strong>
          </div>
          <div className="detail-actions">
            <button className="primary-button green" onClick={() => decide('published')} type="button">
              <Icon name="check" size={15} />
              Publier
            </button>
            <button className="small-button danger" onClick={() => decide('rejected')} type="button">
              <Icon name="x" size={15} />
              Refuser
            </button>
            <Link className="ghost-button inline-link" to="/admin/evenements">
              Retour
            </Link>
          </div>
        </div>
      </Panel>
    </div>
  );
}

export default EventValidationPage;
