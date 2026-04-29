import { notifications } from '../data/dummyData.js';

function Notifications() {
  return (
    <section className="card panel">
      <h2 className="panel-title">Recent notifications</h2>
      <ul className="notification-list">
        {notifications.map((item) => (
          <li key={item.title} className="notification-item">
            <div className="notification-meta">
              <span className="notification-title">{item.title}</span>
              <span className="notification-time">{item.time}</span>
            </div>
            <button className="read-btn" type="button">
              Read
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Notifications;
