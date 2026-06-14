import { Link, NavLink } from 'react-router-dom';
import Avatar from './Avatar';
import Icon from './Icon';

function TopNav({
  brand,
  tone,
  links = [],
  avatar,
  showBell = false,
  profileText,
  homePath = '/',
  bellPath,
  profilePath,
  userName,
  onLogout,
}) {
  return (
    <nav className="nav">
      <Link className={`logo logo-${tone}`} to={homePath}>
        <Icon name={tone === 'purple' ? 'shield' : 'calendar'} size={21} />
        {brand}
      </Link>

      {links.length > 0 && (
        <div className="nav-links">
          {links.map((link) => (
            <NavLink className="nav-link" end={link.end} key={link.path} to={link.path}>
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <div className="nav-actions">
        {showBell && (
          <Link className="notification-button" to={bellPath ?? homePath} aria-label="Notifications">
            <Icon name="bell" size={21} />
            <span />
          </Link>
        )}

        <Link className="avatar-link" to={profilePath ?? homePath} aria-label="Profil">
          <Avatar initials={avatar} tone={tone} />
        </Link>

        {profileText && <span className="profile-text">{profileText}</span>}

        {onLogout && (
          <button
            className="logout-button"
            onClick={onLogout}
            type="button"
            aria-label="Se déconnecter"
            title="Se déconnecter"
          >
            <Icon name="logout" size={18} />
          </button>
        )}
      </div>
    </nav>
  );
}

export default TopNav;
