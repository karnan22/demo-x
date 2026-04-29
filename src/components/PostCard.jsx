import { useState } from 'react';

function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [replies, setReplies] = useState(post.replies);
  const [reposts, setReposts] = useState(post.reposts);

  return (
    <article className="feed-card">
      <div className="post-author">
        <div className="avatar">{post.author.split(' ').map((word) => word[0]).join('')}</div>
        <div className="author-meta">
          <strong>{post.author}</strong>
          <p className="meta-subtitle">
            {post.handle} · {post.time}
          </p>
        </div>
      </div>
      <p className="post-copy">{post.content}</p>
      {post.image && (
        <div className="post-image">
          <img src={post.image} alt="Post visual" />
        </div>
      )}
      <div className="post-actions">
        <button
          type="button"
          className="action-button"
          onClick={() => setReplies((count) => count + 1)}
        >
          <span>💬</span>
          <strong>{replies}</strong>
        </button>
        <button
          type="button"
          className="action-button"
          onClick={() => setReposts((count) => count + 1)}
        >
          <span>🔁</span>
          <strong>{reposts}</strong>
        </button>
        <button
          type="button"
          className={`action-button ${isLiked ? 'active' : ''}`}
          onClick={() => {
            setIsLiked((value) => !value);
            setLikes((count) => count + (isLiked ? -1 : 1));
          }}
        >
          <span>❤️</span>
          <strong>{likes}</strong>
        </button>
        <button type="button" className="action-button">
          <span>📤</span>
          <span>Share</span>
        </button>
      </div>
    </article>
  );
}

export default PostCard;
