import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/', icon: '🏠' },
  { label: 'Explore', path: '/explore', icon: '#' },
  { label: 'Notifications', path: '/notifications', icon: '🔔' },
  { label: 'Messages', path: '/messages', icon: '✉️' },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`primary-sidebar ${isOpen ? 'mobile-open' : ''}`}>
      <div className="brand-card">
        <div className="brand-mark">X</div>
        <div>
          <h1>X</h1>
          <p>Social feed</p>
        </div>
      </div>
      <nav className="nav-menu">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end={item.path === '/'}
            onClick={onClose}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="profile-card">
        <div className="avatar">JD</div>
        <div>
          <p className="profile-name">Jordan Doe</p>
          <p className="profile-handle">@jordandoe</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
