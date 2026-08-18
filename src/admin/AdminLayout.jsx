import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import {
  LayoutDashboard,
  Sparkles,
  User,
  Zap,
  FolderGit2,
  Mail,
  Settings,
  LogOut,
  Eye,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

import DashboardHome from './DashboardHome';
import EditHero from './EditHero';
import EditAbout from './EditAbout';
import EditSkills from './EditSkills';
import EditPortfolio from './EditPortfolio';
import EditContact from './EditContact';
import AccountSettings from './AccountSettings';

export default function AdminLayout({ onBackToSite }) {
  const { auth, logout } = useContent();
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Dashboard Home', icon: LayoutDashboard },
    { id: 'hero', label: 'Edit Hero Section', icon: Sparkles },
    { id: 'about', label: 'Edit About Section', icon: User },
    { id: 'skills', label: 'Edit Skills', icon: Zap },
    { id: 'portfolio', label: 'Edit Portfolio Links', icon: FolderGit2 },
    { id: 'contact', label: 'Edit Contact Info', icon: Mail },
    { id: 'account', label: 'Account Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <DashboardHome setActiveTab={setActiveTab} onBackToSite={onBackToSite} />;
      case 'hero':
        return <EditHero />;
      case 'about':
        return <EditAbout />;
      case 'skills':
        return <EditSkills />;
      case 'portfolio':
        return <EditPortfolio />;
      case 'contact':
        return <EditContact />;
      case 'account':
        return <AccountSettings />;
      default:
        return <DashboardHome setActiveTab={setActiveTab} onBackToSite={onBackToSite} />;
    }
  };

  return (
    <div className="admin-shell">
      {/* Mobile Drawer Overlay Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            zIndex: 90,
          }}
        />
      )}

      {/* Admin Sidebar */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        {/* Sidebar Header */}
        <div
          style={{
            padding: '1.75rem 1.5rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--accent-yellow)',
                color: '#0A0A0A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '1.1rem',
              }}
            >
              M
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem', color: '#f5f5f5' }}>
                SANTHO <span style={{ color: 'var(--accent-yellow)' }}>ADMIN</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Portfolio CMS v1.0
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsSidebarOpen(false)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
            }}
            className="mobile-close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav
          style={{
            flex: 1,
            padding: '1.25rem 0.85rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            overflowY: 'auto',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0.85rem 1rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: isActive ? 'rgba(255, 212, 0, 0.12)' : 'transparent',
                  color: isActive ? 'var(--accent-yellow)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  transition: 'all 0.2s ease',
                  borderLeft: isActive ? '3px solid var(--accent-yellow)' : '3px solid transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.color = '#fff';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }
                }}
              >
                <Icon size={18} color={isActive ? 'var(--accent-yellow)' : 'currentColor'} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isActive && <ChevronRight size={14} color="var(--accent-yellow)" />}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div
          style={{
            padding: '1.25rem 1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <button
            onClick={onBackToSite}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#f5f5f5',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
            }}
          >
            <Eye size={16} color="var(--accent-yellow)" />
            <span>View Public Site</span>
          </button>

          <button
            onClick={logout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              color: '#ef4444',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
            }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-content">
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2.5rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setIsSidebarOpen(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: '#181818',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#fff',
                cursor: 'pointer',
              }}
              className="admin-mobile-toggle"
            >
              <Menu size={20} />
            </button>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Monir Hossen Santho
              </span>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f5f5f5' }}>
                Admin Control Center
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                background: 'rgba(255, 212, 0, 0.08)',
                border: '1px solid var(--accent-yellow-border)',
                borderRadius: '9999px',
                fontSize: '0.82rem',
                color: 'var(--accent-yellow)',
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-yellow)',
                }}
              />
              Live Local Persistence
            </div>

            <button
              onClick={onBackToSite}
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={14} />
              Open Site
            </button>
          </div>
        </div>

        {/* Dynamic Screen Content */}
        {renderContent()}
      </main>

      <style>{`
        @media (max-width: 992px) {
          .mobile-close {
            display: block !important;
          }
          .admin-mobile-toggle {
            display: flex !important;
          }
        }
        @media (min-width: 993px) {
          .admin-mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
