import { Link } from 'react-router-dom';
import Badge from '../components/Badge';
import BarChart from '../components/BarChart';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import Panel from '../components/Panel';
import StatCard from '../components/StatCard';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData } from '../utils/eventDisplay';

function OrganizerDashboard() {
  const { categories, events, reservations, currentUser } = useEventmatch();
  const organizerEvents = events.filter((event) => event.createdBy === currentUser?.id);
  const pendingEvents = organizerEvents.filter((event) => event.status === 'pending');
  const publishedEvents = organizerEvents.filter((event) => event.status === 'published');
  const chartData = organizerEvents.slice(0, 4).map((event) => ({
    label: event.title.slice(0, 10),
    value: reservations.filter((reservation) => reservation.eventId === event.id).length,
  }));

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Tableau de bord</h1>
          <p>Suivez les événements que vous créez dans votre espace organisateur.</p>
        </div>
        <Link className="primary-button green" to="/organisateur/evenements/nouveau">
          <Icon name="plus" size={15} />
          Nouvel événement
        </Link>
      </div>

      <div className="stat-grid grid-three">
        <StatCard icon="calendar" tone="green" value={organizerEvents.length} label="Mes événements" trend={`${pendingEvents.length} en attente`} />
        <StatCard icon="ticket" tone="blue" value={reservations.length} label="Réservations totales" trend="données réelles" />
        <StatCard icon="check" tone="amber" value={publishedEvents.length} label="Événements publiés" trend="validés par admin" />
      </div>

      <div className="dashboard-grid">
        <Panel title="Mes événements" action="Voir tout" actionPath="/organisateur/evenements">
          {organizerEvents.length > 0 ? (
            <DataTable
              columns={['Événement', 'Date', 'Statut']}
              rows={organizerEvents.map((event) => {
                const eventView = getEventCardData(event, categories);
                return [event.title, event.date || 'À définir', <Badge tone={eventView.tone}>{event.status}</Badge>];
              })}
            />
          ) : (
            <EmptyState
              title="Aucun événement"
              message="Créez votre premier événement pour le soumettre à la validation admin."
              action={
                <Link className="primary-button green" to="/organisateur/evenements/nouveau">
                  <Icon name="plus" size={15} />
                  Créer un événement
                </Link>
              }
            />
          )}
        </Panel>
        <Panel title="Réservations par événement">
          {chartData.length > 0 ? (
            <BarChart tone="green" data={chartData} />
          ) : (
            <EmptyState title="Aucune réservation" message="Les réservations apparaîtront lorsque les utilisateurs s'inscriront." />
          )}
        </Panel>
      </div>
    </>
  );
}

export default OrganizerDashboard;
