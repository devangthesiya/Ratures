import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page-header">
      <div className="container">
        <h1>Page not found</h1>
        <p>This link doesn’t lead to a page. <Link to="/posts">Browse the posts</Link>.</p>
      </div>
    </section>
  );
}
