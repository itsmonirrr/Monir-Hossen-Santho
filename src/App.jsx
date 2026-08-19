import React, { useState, useEffect, useCallback } from 'react';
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

// Helper to determine if current URL is the Admin route
function checkIsAdminPath() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase().replace(/\/+$/, '');
  
  return (
    path === '/admin' ||
    path.endsWith('/admin') ||
    hash === '#admin' ||
    hash === '#/admin' ||
    window.location.search.includes('admin=true')
  );
}

function PortfolioApp() {
  const { auth } = useContent();
  // Initialize synchronously so there is zero flicker on /admin
  const [isAdminRoute, setIsAdminRoute] = useState(() => checkIsAdminPath());

  const updateRouteState = useCallback(() => {
    setIsAdminRoute(checkIsAdminPath());
  }, []);

  useEffect(() => {
    // Run immediately on mount
    updateRouteState();

    window.addEventListener('popstate', updateRouteState);
    window.addEventListener('hashchange', updateRouteState);

    // Also poll/check on location changes
    const interval = setInterval(updateRouteState, 300);

    return () => {
      window.removeEventListener('popstate', updateRouteState);
      window.removeEventListener('hashchange', updateRouteState);
      clearInterval(interval);
    };
  }, [updateRouteState]);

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

  // If on Admin route (/admin or #/admin)
  if (isAdminRoute) {
    return (
      <div className="admin-root" style={{ minHeight: '100vh', backgroundColor: '#0a0a0a' }}>
        {!auth.isLoggedIn ? (
          <LoginView onBackToSite={navigateToPortfolio} />
        ) : (
          <AdminLayout onBackToSite={navigateToPortfolio} />
        )}
        <Toast />
      </div>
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
