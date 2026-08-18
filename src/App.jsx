import React, { useState, useEffect } from 'react';
import { ContentProvider, useContent } from './context/ContentContext';

import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';

import LoginView from './admin/LoginView';
import AdminLayout from './admin/AdminLayout';

function PortfolioApp() {
  const { auth } = useContent();
  const [isAdminRoute, setIsAdminRoute] = useState(false);

  // Sync route strictly with URL pathname (/admin) and hash
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname.replace(/\/+$/, ''); // trim trailing slashes
      const hash = window.location.hash;
      
      if (path === '/admin' || hash === '#admin' || hash === '#/admin') {
        setIsAdminRoute(true);
      } else {
        setIsAdminRoute(false);
      }
    };

    checkRoute();
    window.addEventListener('popstate', checkRoute);
    window.addEventListener('hashchange', checkRoute);

    return () => {
      window.removeEventListener('popstate', checkRoute);
      window.removeEventListener('hashchange', checkRoute);
    };
  }, []);

  const navigateToAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPortfolio = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If on Admin route
  if (isAdminRoute) {
    return (
      <>
        {!auth.isLoggedIn ? (
          <LoginView onBackToSite={navigateToPortfolio} />
        ) : (
          <AdminLayout onBackToSite={navigateToPortfolio} />
        )}
        <Toast />
      </>
    );
  }

  // Public Single-Page Portfolio
  return (
    <div className="portfolio-root" style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#0a0a0a' }}>
      {/* 60fps ambient particle & mouse glow canvas */}
      <BackgroundCanvas />

      {/* Sticky Blurred Navbar */}
      <Navbar onNavigateToAdmin={navigateToAdmin} />

      {/* Main Page Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Contact />
      </main>

      {/* Footer with copyright & admin entry */}
      <Footer onNavigateToAdmin={navigateToAdmin} />

      {/* Global Notification Toast */}
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <PortfolioApp />
    </ContentProvider>
  );
}
