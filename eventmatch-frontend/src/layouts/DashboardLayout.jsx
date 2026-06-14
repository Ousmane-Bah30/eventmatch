import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';
import { useEventmatch } from '../context/useEventmatch';

function DashboardLayout({
  brand,
  tone,
  showBell = false,
  sidebarItems,
  homePath,
  bellPath,
  profilePath,
}) {
  const { currentUser, logout } = useEventmatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/connexion', { replace: true });
  };

  const initials = currentUser
    ? currentUser.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : tone === 'purple' ? 'AD' : 'OR';

  return (
    <section className="page page-on">
      <TopNav
        brand={brand}
        tone={tone}
        avatar={initials}
        showBell={showBell}
        profileText={currentUser?.name}
        homePath={homePath}
        bellPath={bellPath}
        profilePath={profilePath}
        onLogout={handleLogout}
      />
      <div className="shell">
        <Sidebar tone={tone} items={sidebarItems} />
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </section>
  );
}

export default DashboardLayout;
