import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import NotFound from './NotFound';
import ReactGA from 'react-ga4';
import Markdown from 'react-markdown';

import { POSTS } from '../data/posts';

function useReadingProgress(bodyRef, barRef, post) {
  useEffect(() => {
    if (!post) return;
    let rafId = null;
    const milestones = new Set([25, 50, 75, 100]);

    function update() {
      const el = bodyRef.current;
      const bar = barRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const elTop = window.scrollY + rect.top;
      const elHeight = rect.height;
      const scrolled = window.scrollY + window.innerHeight - elTop;
      const progress = Math.min(Math.max(scrolled / elHeight, 0), 1);
      if (document.visibilityState === 'visible') {
        for (const depth of milestones) {
          if (progress * 100 >= depth) {
            milestones.delete(depth);
            ReactGA.event('scroll_depth', { depth: depth + '%', post_slug: post.slug, post_title: post.title });
          }
        }
      }
      bar.style.transform = `scaleX(${progress})`;
    }

    function handleScroll() {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        update();
        rafId = null;
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Measure after the layout has reset scroll for the new article.
    handleScroll();
    document.addEventListener('visibilitychange', handleScroll);
    return () => {
      document.removeEventListener('visibilitychange', handleScroll);
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [bodyRef, barRef, post]);
}

function useReadingTime(post) {
  useEffect(() => {
    if (!post) return;
    let start = null;
    let remainder = 0;

    function flush() {
      if (start === null) return;
      const elapsed = remainder + performance.now() - start;
      start = null;
      const seconds = Math.floor(elapsed / 1000);
      remainder = elapsed % 1000;
      if (seconds > 0) {
        ReactGA.event('post_read_time', { seconds, post_title: post.title, post_slug: post.slug });
      }
    }

    function syncVisibility() {
      if (document.visibilityState === 'visible') start ??= performance.now();
      else flush();
    }

    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    window.addEventListener('pagehide', flush);
    window.addEventListener('pageshow', syncVisibility);
    return () => {
      flush();
      document.removeEventListener('visibilitychange', syncVisibility);
      window.removeEventListener('pagehide', flush);
      window.removeEventListener('pageshow', syncVisibility);
    };
  }, [post]);
}

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function ShareButtons({ post }) {
  const [copied, setCopied] = useState(false);
  const [manualUrl, setManualUrl] = useState('');

  function trackShare(method) {
    ReactGA.event('share', {
      method,
      post_title: post.title,
      post_slug: post.slug,
      post_type: post.type,
      post_tags: post.tags.join(', '),
      content_url: `${window.location.origin}/posts/${post.slug}`,
    });
  }

  async function copyLink() {
    const url = new URL('/posts/' + post.slug, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      trackShare('copy_link');
      setCopied(true);
      setManualUrl('');
    } catch {
      setCopied(false);
      setManualUrl(url);
    }
  }

  function shareOnX() {
    const url = `${window.location.origin}/posts/${post.slug}`;
    const text = `${post.title} — Ratures`;
    trackShare('share_x');
    window.open(
      `https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <div className="share-buttons">
      <button className="btn btn--outline" onClick={copyLink}>
        {copied ? 'Copied!' : 'Copy link'}
      </button>
      {manualUrl && <label>Copy this link <input readOnly value={manualUrl} onFocus={e => e.target.select()} /></label>}
      <button className="btn btn--outline" onClick={shareOnX}>
        Share on X
      </button>
    </div>
  );
}

function RelatedPosts({ currentPost }) {
  const related = POSTS
    .filter(p => p.slug !== currentPost.slug)
    .map(p => ({
      ...p,
      sharedTags: p.tags.filter(t => currentPost.tags.includes(t)).length,
    }))
    .sort((a, b) => b.sharedTags - a.sharedTags)
    .slice(0, 2);

  if (related.length === 0) return null;

  return (
    <section className="related-posts">
      <h2>keep reading</h2>
      <div className="posts-grid">
        {related.map(post => (
          <Link key={post.slug} className="post-card" to={`/posts/${post.slug}`}>
            <div className="post-card-meta">
              <span className="post-card-date">{formatDate(post.date)}</span>
              <span className="post-card-time">{post.time}</span>
              <span className="post-card-reading-time">{post.readingTime} min</span>
              <span className="post-card-type">{post.type}</span>
            </div>
            <div className="post-card-content">
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <div className="post-card-tags">
                {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Post() {
  const { slug } = useParams();
  const post = POSTS.find(p => p.slug === slug);

  const bodyRef = useRef(null);
  const progressBarRef = useRef(null);
  useReadingProgress(bodyRef, progressBarRef, post);
  useReadingTime(post);

  if (!post) return <NotFound />;

  return (
    <>
      <div ref={progressBarRef} className="reading-progress" style={{ transform: 'scaleX(0)' }} />
      <article className="post-article">
        <div className="container">
          <header className="post-article-header">
            <h1>{post.title}</h1>
            <div className="post-article-meta">
              <span>{post.displayDate}</span>
              <span>&middot;</span>
              <span>{post.time}</span>
              <span>&middot;</span>
              <span>{post.readingTime} min read</span>
              <span>&middot;</span>
              <span className="post-card-type">{post.type}</span>
            </div>
            <div className="post-article-tags">
              {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            </div>
          </header>

          <div ref={bodyRef} className="post-article-body">
            <Markdown>{post.content}</Markdown>
          </div>

          <ShareButtons key={slug} post={post} />

          <RelatedPosts currentPost={post} />
        </div>
      </article>
    </>
  );
}
