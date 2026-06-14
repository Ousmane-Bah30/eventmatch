import { Outlet, useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import { userNavLinks } from '../data/eventmatchData';
import { useEventmatch } from '../context/useEventmatch';

function UserLayout() {
  const { currentUser, logout } = useEventmatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/connexion', { replace: true });
  };

  // Initiales depuis le nom
  const initials = currentUser
    ? currentUser.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'UT';

  return (
    <section className="page page-on">
      <TopNav
        brand="EventMatch GN"
        tone="blue"
        links={userNavLinks}
        avatar={initials}
        homePath="/utilisateur"
        bellPath="/utilisateur/notifications"
        profilePath="/utilisateur/profil"
        showBell
        userName={currentUser?.name}
        onLogout={handleLogout}
      />
      <Outlet />
    </section>
  );
}

export default UserLayout;
