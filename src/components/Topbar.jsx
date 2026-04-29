import { useLocation } from 'react-router-dom';

const titles = {
  '/': 'Home',
  '/explore': 'Explore',
  '/notifications': 'Notifications',
  '/messages': 'Messages',
};

function Topbar({ onMenuClick, searchQuery, onSearch }) {
  const location = useLocation();
  const title = titles[location.pathname] || 'Home';

  return (
    <header className="topbar">
      <div className="topbar-title">
        <button className="mobile-menu-btn" onClick={onMenuClick} aria-label="Open menu">
          ☰
        </button>
        <h2>{title}</h2>
      </div>
      <div className="topbar-actions">
        <div className="search-field">
          <span>🔍</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search X"
            aria-label="Search"
          />
        </div>
        <button className="profile-action" aria-label="Profile">
          <span className="avatar small">JD</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;
