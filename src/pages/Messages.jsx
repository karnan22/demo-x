import { messages } from '../data/dummyData.js';

function Messages() {
  return (
    <section className="card panel">
      <h2 className="panel-title">Messages</h2>
      <ul className="message-list">
        {messages.map((message) => (
          <li key={message.title} className="message-item">
            <div className="message-meta">
              <span className="message-title">{message.title}</span>
              <span className="message-subtitle">{message.subtitle}</span>
            </div>
            <span className="notification-time">{message.time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Messages;
