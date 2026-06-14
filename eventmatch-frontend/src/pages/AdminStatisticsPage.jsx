import { useEventmatch } from '../context/useEventmatch';
import Panel from '../components/Panel';
import StatCard from '../components/StatCard';
import BarChart from '../components/BarChart';
import EmptyState from '../components/EmptyState';

function AdminStatisticsPage() {
  const { accounts, events, categories, reservations } = useEventmatch();

  const totalUsers = accounts.filter((a) => a.role === 'user').length;
  const totalOrganizers = accounts.filter((a) => a.role === 'organizer').length;
  const totalEvents = events.length;
  const publishedEvents = events.filter((e) => e.status === 'published').length;
  const totalReservations = reservations.length;

  // Reservations per category for the chart
  const chartData = categories.map((category) => {
    // Find events in this category
    const categoryEventIds = events.filter((e) => e.categoryId === category.id).map((e) => e.id);
    // Count reservations for these events
    const categoryReservations = reservations.filter((r) => categoryEventIds.includes(r.eventId)).length;
    
    return {
      label: category.label,
      value: categoryReservations
    };
  }).filter(data => data.value > 0); // Only show categories with reservations

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Statistiques Globales</h1>
          <p>Vue d'ensemble de l'activité sur toute la plateforme EventMatch.</p>
        </div>
      </div>

      <div className="stat-grid grid-four">
        <StatCard icon="users" tone="blue" value={totalUsers + totalOrganizers} label="Utilisateurs totaux" trend={`${totalOrganizers} organisateurs`} />
        <StatCard icon="calendar" tone="purple" value={totalEvents} label="Événements" trend={`${publishedEvents} publiés`} />
        <StatCard icon="ticket" tone="green" value={totalReservations} label="Réservations" trend="Volume global" />
        <StatCard icon="tag" tone="amber" value={categories.length} label="Catégories" trend="Actives" />
      </div>

      <div className="dashboard-grid">
        <Panel title="Réservations par catégorie">
          {chartData.length > 0 ? (
            <BarChart tone="purple" data={chartData} />
          ) : (
            <EmptyState title="Aucune donnée" message="Les graphiques apparaîtront lorsque des réservations seront effectuées." />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default AdminStatisticsPage;
