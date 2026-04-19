import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setPosts(response.data);
    } catch (err) {
      setError('Failed to fetch posts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Live search filter
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <div className="header">
        <h1>📊 API Dashboard</h1>
        <p className="subtitle">Live data from JSONPlaceholder API</p>

        {/* Search bar */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-search" onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        {/* Stats */}
        {!loading && !error && (
          <div className="stats">
            <span className="stat">📋 Total: {posts.length}</span>
            <span className="stat">🔍 Showing: {filteredPosts.length}</span>
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="status-box loading">
          <div className="spinner"></div>
          <p>Fetching posts...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="status-box error">
          <p>❌ {error}</p>
          <button onClick={fetchPosts}>Try Again</button>
        </div>
      )}

      {/* No results */}
      {!loading && !error && filteredPosts.length === 0 && (
        <div className="status-box empty">
          <p>🔍 No posts found for "{search}"</p>
        </div>
      )}

      {/* Data */}
      {!loading && !error && filteredPosts.length > 0 && (
        <Dashboard posts={filteredPosts} onRefresh={fetchPosts} />
      )}
    </div>
  );
}

export default App;