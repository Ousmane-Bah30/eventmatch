import { useEventmatch } from '../context/useEventmatch';
import Panel from '../components/Panel';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Badge from '../components/Badge';
import { Link } from 'react-router-dom';

function AdminAlertsPage() {
  const { events, accounts } = useEventmatch();

  // Generate dynamic alerts based on pending events and recent organizers
  const pendingEvents = events.filter((e) => e.status === 'pending');
  const activeOrganizers = accounts.filter((a) => a.role === 'organizer');

  const alerts = [];

  // Alert for pending events
  if (pendingEvents.length > 0) {
    alerts.push({
      id: 'alert-1',
      severity: 'warning',
      title: 'Événements en attente',
      message: `${pendingEvents.length} événement(s) nécessitent une validation de votre part.`,
      date: new Date().toLocaleDateString(),
      action: '/admin/evenements'
    });
  }

  // Alert for platform activity (mocked based on data)
  if (activeOrganizers.length === 0) {
    alerts.push({
      id: 'alert-2',
      severity: 'info',
      title: 'Aucun organisateur',
      message: 'La plateforme ne compte actuellement aucun organisateur.',
      date: new Date().toLocaleDateString(),
      action: '/admin/organisateurs'
    });
  }

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Alertes Système</h1>
          <p>Suivez les incidents et les actions requises sur la plateforme.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title="Journal des alertes">
          {alerts.length > 0 ? (
            <DataTable
              columns={['Niveau', 'Alerte', 'Description', 'Date', 'Action']}
              rows={alerts.map((alert) => [
                <Badge tone={alert.severity === 'warning' ? 'amber' : 'blue'}>
                  {alert.severity === 'warning' ? 'Attention' : 'Info'}
                </Badge>,
                <strong>{alert.title}</strong>,
                alert.message,
                alert.date,
                <Link className="small-button purple" to={alert.action}>
                  Traiter
                </Link>
              ])}
            />
          ) : (
            <EmptyState
              title="Tout va bien !"
              message="Aucune alerte système ni action requise pour le moment."
            />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default AdminAlertsPage;
