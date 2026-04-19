import React, { useState } from 'react';

function PostCard({ post, view }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`post-card ${view === 'list' ? 'list-card' : ''}`}>

      {/* Post ID badge */}
      <span className="post-id">#{post.id}</span>

      {/* Title */}
      <h3 className="post-title">
        {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
      </h3>

      {/* Body — truncated unless expanded */}
      <p className="post-body">
        {expanded ? post.body : `${post.body.slice(0, 80)}...`}
      </p>

      {/* Toggle button */}
      <div className="card-footer">
        <span className="user-tag">👤 User {post.userId}</span>
        <button
          className="expand-btn"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show Less ▲' : 'Read More ▼'}
        </button>
      </div>
    </div>
  );
}

export default PostCard;