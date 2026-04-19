import React, { useState } from 'react';
import PostCard from './PostCard';

function Dashboard({ posts, onRefresh }) {
  const [view, setView] = useState('grid'); // grid ya list view

  return (
    <div className="dashboard">

      {/* Dashboard toolbar */}
      <div className="toolbar">
        <h2>📝 Posts <span className="count-badge">{posts.length}</span></h2>
        <div className="toolbar-right">
          {/* View toggle */}
          <button
            className={`view-btn ${view === 'grid' ? 'active' : ''}`}
            onClick={() => setView('grid')}
          >⊞ Grid</button>
          <button
            className={`view-btn ${view === 'list' ? 'active' : ''}`}
            onClick={() => setView('list')}
          >≡ List</button>

          {/* Refresh button */}
          <button className="refresh-btn" onClick={onRefresh}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Posts grid or list */}
      <div className={view === 'grid' ? 'posts-grid' : 'posts-list'}>
        {posts.map(post => (
          <PostCard key={post.id} post={post} view={view} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;