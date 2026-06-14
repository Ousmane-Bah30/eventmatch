import { useEventmatch } from '../context/useEventmatch';
import Panel from '../components/Panel';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Badge from '../components/Badge';

function OrganizerReservationsPage() {
  const { events, reservations, currentUser } = useEventmatch();

  const organizerEvents = events.filter((event) => event.createdBy === currentUser?.id);
  
  // Create a summary of reservations per event
  const reservationSummary = organizerEvents.map(event => {
    const eventReservations = reservations.filter(r => r.eventId === event.id);
    const confirmed = eventReservations.filter(r => r.status === 'confirmed').length;
    
    return {
      id: event.id,
      title: event.title,
      date: event.date || 'À définir',
      capacity: event.capacity || 0,
      totalReservations: eventReservations.length,
      confirmedReservations: confirmed,
      status: event.status
    };
  });

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Réservations</h1>
          <p>Vue d'ensemble des réservations pour chacun de vos événements.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title="Suivi des réservations par événement">
          {reservationSummary.length > 0 ? (
            <DataTable
              columns={['Événement', 'Date', 'Capacité totale', 'Réservations', 'Statut']}
              rows={reservationSummary.map((summary) => [
                summary.title,
                summary.date,
                summary.capacity > 0 ? summary.capacity : 'Illimité',
                `${summary.totalReservations} inscrits`,
                <Badge tone={summary.status === 'published' ? 'green' : 'amber'}>
                  {summary.status === 'published' ? 'Publié' : 'En attente'}
                </Badge>
              ])}
            />
          ) : (
            <EmptyState
              title="Aucun événement"
              message="Vous n'avez pas encore créé d'événement."
            />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default OrganizerReservationsPage;
