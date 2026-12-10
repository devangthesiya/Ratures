import { useState } from 'react';
import { Link } from 'react-router-dom';
import { POSTS } from '../data/posts';

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function PostCard({ post }) {
  return (
    <Link className="post-card" to={`/posts/${post.slug}`}>
      <div className="post-card-meta">
        <span className="post-card-date">{formatDate(post.date)}</span>
        <span className="post-card-time">{post.time}</span>
        <span className="post-card-reading-time">{post.readingTime} min</span>
        <span className="post-card-type">{post.type}</span>
      </div>
      <div className="post-card-content">
        <h2>{post.title}</h2>
        <p>{post.description}</p>
        <div className="post-card-tags">
          {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
      </div>
    </Link>
  );
}

export default function Posts() {


  const allTags = [...new Set(POSTS.flatMap(p => p.tags))].sort();
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = POSTS.filter(post => {
    const matchesTag = activeTag === 'all' || post.tags.includes(activeTag);
    if (!q) return matchesTag;
    const matchesQuery =
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      post.tags.join(' ').toLowerCase().includes(q);
    return matchesTag && matchesQuery;
  });

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>posts</h1>
          <p>everything i've written &mdash; filter by tag or just scroll through</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <input
            type="text"
            className="search-input"
            aria-label="Search posts"
            placeholder="Search posts..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />

          <div className="tags-filter">
            <button
              className={`tag${activeTag === 'all' ? ' active' : ''}`}
              aria-pressed={activeTag === 'all'}
              onClick={() => setActiveTag('all')}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                className={`tag${activeTag === tag ? ' active' : ''}`}
                aria-pressed={activeTag === tag}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="posts-grid">
            {filtered.length === 0 ? (
              <div className="empty-state"><p>No posts match that filter.</p></div>
            ) : (
              filtered.map(post => <PostCard key={post.slug} post={post} />)
            )}
          </div>
        </div>
      </section>
    </>
  );
}
