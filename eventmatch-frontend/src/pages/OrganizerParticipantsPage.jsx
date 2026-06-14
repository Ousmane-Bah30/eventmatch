import { useEventmatch } from '../context/useEventmatch';
import Panel from '../components/Panel';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Badge from '../components/Badge';

function OrganizerParticipantsPage() {
  const { events, reservations, accounts, currentUser } = useEventmatch();

  // 1. Get all events created by the current organizer
  const organizerEvents = events.filter((event) => event.createdBy === currentUser?.id);
  const organizerEventIds = organizerEvents.map((e) => e.id);

  // 2. Get all reservations for these events
  const organizerReservations = reservations.filter((res) => organizerEventIds.includes(res.eventId));

  // 3. Map reservations to participant data for the table
  const participantsList = organizerReservations.map((reservation) => {
    const event = events.find((e) => e.id === reservation.eventId);
    const user = accounts.find((a) => a.id === reservation.userId);

    return {
      id: reservation.id,
      userName: user ? user.name : 'Utilisateur inconnu',
      userEmail: user ? user.email : 'N/A',
      eventTitle: event ? event.title : 'Événement inconnu',
      date: new Date(reservation.createdAt).toLocaleDateString(),
      status: reservation.status,
    };
  });

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Participants</h1>
          <p>Consultez la liste des utilisateurs inscrits à vos événements.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title="Liste des participants">
          {participantsList.length > 0 ? (
            <DataTable
              columns={['Participant', 'Email', 'Événement', "Date d'inscription", 'Statut']}
              rows={participantsList.map((p) => [
                p.userName,
                p.userEmail,
                p.eventTitle,
                p.date,
                <Badge tone={p.status === 'confirmed' ? 'green' : 'amber'}>
                  {p.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                </Badge>
              ])}
            />
          ) : (
            <EmptyState
              title="Aucun participant"
              message="Personne ne s'est encore inscrit à vos événements."
            />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default OrganizerParticipantsPage;
