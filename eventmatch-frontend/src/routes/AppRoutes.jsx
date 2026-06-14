import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import { adminSidebarItems, organizerSidebarItems } from '../data/eventmatchData';
import DashboardLayout from '../layouts/DashboardLayout';
import UserLayout from '../layouts/UserLayout';
import AdminAccountsPage from '../pages/AdminAccountsPage';
import AdminAlertsPage from '../pages/AdminAlertsPage';
import AdminCategoriesPage from '../pages/AdminCategoriesPage';
import AdminDashboard from '../pages/AdminDashboard';
import AdminEventsPage from '../pages/AdminEventsPage';
import AdminStatisticsPage from '../pages/AdminStatisticsPage';
import CategoryEvents from '../pages/CategoryEvents';
import EventDetails from '../pages/EventDetails';
import EventValidationPage from '../pages/EventValidationPage';
import LoginPage from '../pages/LoginPage';
import OrganizerDashboard from '../pages/OrganizerDashboard';
import OrganizerEventsPage from '../pages/OrganizerEventsPage';
import OrganizerParticipantsPage from '../pages/OrganizerParticipantsPage';
import OrganizerReservationsPage from '../pages/OrganizerReservationsPage';
import OrganizerStatisticsPage from '../pages/OrganizerStatisticsPage';
import ProfileSettingsPage from '../pages/ProfileSettingsPage';
import UserCollectionPage from '../pages/UserCollectionPage';
import UserHome from '../pages/UserHome';
import UserSearch from '../pages/UserSearch';

/** Page de substitution légère pour les sections "à venir" */
function ComingSoon({ title, message }) {
  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>{title}</h1>
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* ── Authentification ──────────────────────────────────────────── */}
      <Route path="/connexion" element={<LoginPage />} />

      {/* ── Espace utilisateur ────────────────────────────────────────── */}
      <Route
        path="utilisateur"
        element={
          <ProtectedRoute role="user">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<UserHome />} />
        <Route path="reservations" element={<UserCollectionPage type="reservations" />} />
        <Route path="recommandations" element={<UserCollectionPage type="recommendations" />} />
        <Route path="favoris" element={<UserCollectionPage type="favorites" />} />
        <Route path="recherche" element={<UserSearch />} />
        <Route path="categories/:categoryId" element={<CategoryEvents />} />
        <Route path="evenements/:eventId" element={<EventDetails />} />
        <Route
          path="notifications"
          element={
            <ComingSoon
              title="Notifications"
              message="Vos notifications apparaîtront ici dès qu'une activité sera détectée."
            />
          }
        />
        <Route
          path="profil"
          element={<ProfileSettingsPage />}
        />
      </Route>

      {/* ── Espace organisateur ───────────────────────────────────────── */}
      <Route
        path="organisateur"
        element={
          <ProtectedRoute role="organizer">
            <DashboardLayout
              brand="EventMatch — Organisateur"
              tone="green"
              homePath="/organisateur"
              profilePath="/organisateur/parametres"
              sidebarItems={organizerSidebarItems}
            />
          </ProtectedRoute>
        }
      >
        <Route index element={<OrganizerDashboard />} />
        <Route path="evenements" element={<OrganizerEventsPage />} />
        <Route path="evenements/nouveau" element={<OrganizerEventsPage />} />
        <Route path="participants" element={<OrganizerParticipantsPage />} />
        <Route path="reservations" element={<OrganizerReservationsPage />} />
        <Route path="statistiques" element={<OrganizerStatisticsPage />} />
        <Route
          path="parametres"
          element={<ProfileSettingsPage />}
        />
        {/* Toute route inconnue → tableau de bord organisateur */}
        <Route path="*" element={<Navigate to="/organisateur" replace />} />
      </Route>

      {/* ── Espace admin ──────────────────────────────────────────────── */}
      <Route
        path="admin"
        element={
          <ProtectedRoute role="admin">
            <DashboardLayout
              brand="EventMatch — Administration"
              tone="purple"
              showBell
              homePath="/admin"
              bellPath="/admin/alertes"
              profilePath="/admin/parametres"
              sidebarItems={adminSidebarItems}
            />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="utilisateurs" element={<AdminAccountsPage role="user" />} />
        <Route path="organisateurs" element={<AdminAccountsPage role="organizer" />} />
        <Route path="administrateurs" element={<AdminAccountsPage role="admin" />} />
        <Route path="evenements" element={<AdminEventsPage />} />
        <Route path="evenements/:eventId/validation" element={<EventValidationPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="statistiques" element={<AdminStatisticsPage />} />
        <Route path="alertes" element={<AdminAlertsPage />} />
        <Route
          path="parametres"
          element={<ProfileSettingsPage />}
        />
        {/* Toute route inconnue → tableau de bord admin */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>

      {/* ── Défaut : page de connexion ────────────────────────────────── */}
      <Route path="*" element={<Navigate to="/connexion" replace />} />
    </Routes>
  );
}

export default AppRoutes;
