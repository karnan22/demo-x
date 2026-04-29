import { useState } from 'react';

function CreatePost({ onPost }) {
  const [content, setContent] = useState('');

  function handleSubmit() {
    const trimmed = content.trim();
    if (!trimmed) return;
    onPost(trimmed);
    setContent('');
  }

  return (
    <section className="card create-card">
      <div className="create-header">
        <div className="avatar">JD</div>
        <div>
          <p className="create-title">Share your thoughts</p>
          <p className="create-subtitle">Quick UI interaction with dummy data.</p>
        </div>
      </div>
      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="What’s happening?"
      />
      <div className="action-row">
        <div className="toolbar-pill">#design</div>
        <div className="toolbar-pill">📷 Add image</div>
        <button type="button" className="primary-button" onClick={handleSubmit}>
          Post
        </button>
      </div>
    </section>
  );
}

export default CreatePost;
