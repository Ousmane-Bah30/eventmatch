import { NavLink } from 'react-router-dom';
import Icon from './Icon';

function Sidebar({ tone, items }) {
  return (
    <aside className="sidebar">
      {items.map((item) =>
        item.type === 'separator' ? (
          <div className="sidebar-separator" key={item.id} />
        ) : (
          <NavLink
            className={({ isActive }) => `sidebar-item ${isActive ? `active active-${tone}` : ''}`}
            end={item.end}
            key={item.label}
            to={item.path}
          >
            <Icon name={item.icon} size={18} />
            {item.label}
            {item.badge && <span className="sidebar-badge">{item.badge}</span>}
          </NavLink>
        ),
      )}
    </aside>
  );
}

export default Sidebar;
