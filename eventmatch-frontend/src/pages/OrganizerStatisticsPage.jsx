import { useEventmatch } from '../context/useEventmatch';
import Panel from '../components/Panel';
import StatCard from '../components/StatCard';
import BarChart from '../components/BarChart';
import EmptyState from '../components/EmptyState';

function OrganizerStatisticsPage() {
  const { events, reservations, currentUser } = useEventmatch();

  const organizerEvents = events.filter((event) => event.createdBy === currentUser?.id);
  const organizerEventIds = organizerEvents.map(e => e.id);
  const organizerReservations = reservations.filter(r => organizerEventIds.includes(r.eventId));

  const totalEvents = organizerEvents.length;
  const totalReservations = organizerReservations.length;
  const publishedEvents = organizerEvents.filter(e => e.status === 'published').length;

  const chartData = organizerEvents.map(event => {
    return {
      label: event.title.length > 15 ? event.title.substring(0, 15) + '...' : event.title,
      value: reservations.filter(r => r.eventId === event.id).length
    };
  });

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Statistiques</h1>
          <p>Analysez les performances et la popularité de vos événements.</p>
        </div>
      </div>

      <div className="stat-grid grid-three">
        <StatCard icon="calendar" tone="green" value={totalEvents} label="Événements créés" trend="Total" />
        <StatCard icon="ticket" tone="blue" value={totalReservations} label="Réservations totales" trend="Toutes confondues" />
        <StatCard icon="check" tone="amber" value={publishedEvents} label="Événements publiés" trend="Visibles par tous" />
      </div>

      <div className="dashboard-grid">
        <Panel title="Comparatif des réservations">
          {chartData.length > 0 ? (
            <BarChart tone="blue" data={chartData} />
          ) : (
            <EmptyState title="Aucune donnée" message="Créez des événements pour voir des graphiques." />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default OrganizerStatisticsPage;
