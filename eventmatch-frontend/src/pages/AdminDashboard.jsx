import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import DataTable from '../components/DataTable';
import Icon from '../components/Icon';
import Panel from '../components/Panel';
import StatCard from '../components/StatCard';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData } from '../utils/eventDisplay';

function AdminDashboard() {
  const { accounts, categories, events } = useEventmatch();
  const users = accounts.filter((account) => account.role === 'user');
  const organizers = accounts.filter((account) => account.role === 'organizer');
  const admins = accounts.filter((account) => account.role === 'admin');
  const pendingEvents = events.filter((event) => event.status === 'pending');
  const publishedEvents = events.filter((event) => event.status === 'published');

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Vue globale de la plateforme</h1>
          <p>Supervision des données que vous créez dans l'application.</p>
        </div>
        <span className="system-pill">
          <span />
          Système opérationnel
        </span>
      </div>

      <div className="stat-grid grid-four">
        <StatCard icon="users" tone="blue" value={users.length} label="Utilisateurs" trend="créés par admin" />
        <StatCard icon="building" tone="green" value={organizers.length} label="Organisateurs" trend="créés par admin" />
        <StatCard icon="shield" tone="purple" value={admins.length} label="Administrateurs" trend="créés par admin" />
        <StatCard icon="calendar" tone="amber" value={publishedEvents.length} label="Événements publiés" trend={`${pendingEvents.length} en attente`} />
      </div>

      <div className="dashboard-grid">
        <Panel title="Actions rapides">
          <div className="quick-actions">
            <Link className="primary-button blue" to="/admin/utilisateurs">
              <Icon name="users" size={15} />
              Créer un utilisateur
            </Link>
            <Link className="primary-button green" to="/admin/organisateurs">
              <Icon name="building" size={15} />
              Créer un organisateur
            </Link>
            <Link className="primary-button purple" to="/admin/administrateurs">
              <Icon name="shield" size={15} />
              Créer un admin
            </Link>
            <Link className="ghost-button inline-link" to="/admin/categories">
              Gérer les catégories
            </Link>
          </div>
        </Panel>
        <Panel title="Événements à valider" action="Voir tout" actionPath="/admin/evenements">
          {pendingEvents.length > 0 ? (
            <DataTable
              columns={['Événement', 'Catégorie', 'Actions']}
              rows={pendingEvents.map((event) => {
                const eventView = getEventCardData(event, categories);
                return [
                  event.title,
                  eventView.label,
                  <div className="action-row">
                    <Link className="small-button green" to={`/admin/evenements/${event.id}/validation?decision=valider`}>
                      <Icon name="check" size={13} />
                      Valider
                    </Link>
                    <Link className="small-button danger" to={`/admin/evenements/${event.id}/validation?decision=refuser`}>
                      <Icon name="x" size={13} />
                      Refuser
                    </Link>
                  </div>,
                ];
              })}
            />
          ) : (
            <EmptyState title="Aucun événement en attente" message="Les événements soumis par les organisateurs apparaîtront ici." />
          )}
        </Panel>
      </div>
    </>
  );
}

export default AdminDashboard;
