import { suggestions } from '../data/dummyData.js';
import { useState } from 'react';

function SuggestionPanel() {
  const [followed, setFollowed] = useState([]);

  return (
    <section className="panel">
      <h2 className="panel-title">Who to follow</h2>
      <ul className="suggestion-list">
        {suggestions.map((person) => (
          <li key={person.handle} className="suggestion-item">
            <div className="suggestion-meta">
              <span className="suggestion-name">{person.name}</span>
              <span className="suggestion-handle">{person.handle}</span>
            </div>
            <button
              type="button"
              className="follow-btn"
              onClick={() =>
                setFollowed((current) =>
                  current.includes(person.handle)
                    ? current.filter((item) => item !== person.handle)
                    : [...current, person.handle]
                )
              }
            >
              {followed.includes(person.handle) ? 'Following' : 'Follow'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SuggestionPanel;
