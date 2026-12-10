import { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';
import { Analytics } from '@vercel/analytics/react';
import useMeta from '../hooks/useMeta';
import Header from './Header';
import Footer from './Footer';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      className={`back-to-top${visible ? ' visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

export default function Layout() {
  const location = useLocation();

  const lastPage = useRef(null);
  const page = location.pathname + location.search;
  useMeta(location.pathname);

  useEffect(() => {
    if (lastPage.current === page) return;
    lastPage.current = page;
    ReactGA.send({ hitType: 'pageview', page, title: document.title });
  }, [page]);

  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <Analytics />
    </>
  );
}
