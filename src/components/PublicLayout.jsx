import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import '../pages/PublicSite.css';

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  return null;
}

export default function PublicLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="public-main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
