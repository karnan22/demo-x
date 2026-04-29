import { trends } from '../data/dummyData.js';

function TrendPanel() {
  return (
    <section className="panel">
      <h2 className="panel-title">Trends for you</h2>
      <ul className="trend-list">
        {trends.map((trend) => (
          <li key={trend.label} className="trend-item">
            <div className="trend-meta">
              <span className="trend-count">Trending</span>
              <span className="trend-name">{trend.label}</span>
            </div>
            <span>{trend.count}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TrendPanel;
