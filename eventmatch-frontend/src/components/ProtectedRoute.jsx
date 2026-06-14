import { Navigate } from 'react-router-dom';
import { useEventmatch } from '../context/useEventmatch';

/**
 * Protège une route selon l'état d'authentification et le rôle.
 *
 * @param {string|string[]} role - Rôle(s) autorisé(s). Absent = toute personne connectée.
 * @param {string} redirectTo   - Redirection si non autorisé (défaut : /connexion)
 */
function ProtectedRoute({ children, role, redirectTo = '/connexion' }) {
  const { currentUser } = useEventmatch();

  if (!currentUser) {
    return <Navigate to="/connexion" replace />;
  }

  if (role) {
    const allowed = Array.isArray(role) ? role : [role];
    if (!allowed.includes(currentUser.role)) {
      // Rediriger vers son espace
      const home = {
        admin: '/admin',
        organizer: '/organisateur',
        user: '/utilisateur',
      };
      return <Navigate to={home[currentUser.role] ?? '/connexion'} replace />;
    }
  }

  return children;
}

export default ProtectedRoute;
