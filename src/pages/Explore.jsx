import TrendPanel from '../components/TrendPanel.jsx';
import SuggestionPanel from '../components/SuggestionPanel.jsx';

function Explore() {
  return (
    <div>
      <section className="card create-card">
        <div className="create-header">
          <div className="avatar">🌐</div>
          <div>
            <p className="create-title">Explore trends and topics</p>
            <p className="create-subtitle">Discover what people are talking about.</p>
          </div>
        </div>
      </section>
      <TrendPanel />
      <SuggestionPanel />
    </div>
  );
}

export default Explore;
