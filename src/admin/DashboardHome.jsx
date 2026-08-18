import React from 'react';
import { useContent } from '../context/ContentContext';
import { 
  Sparkles, 
  Terminal, 
  FolderGit2, 
  User, 
  Mail, 
  Eye, 
  Settings, 
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function DashboardHome({ setActiveTab, onBackToSite }) {
  const { content, resetToDefaults } = useContent();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all portfolio sections to original defaults?')) {
      resetToDefaults();
    }
  };

  return (
    <div>
      {/* Welcome Banner */}
      <div
        className="admin-card"
        style={{
          background: 'linear-gradient(135deg, #181818 0%, #121212 100%)',
          border: '1px solid rgba(255, 212, 0, 0.25)',
          padding: '2.5rem',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '2rem',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '250px',
            height: '250px',
            background: 'radial-gradient(circle, rgba(255, 212, 0, 0.12), transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--accent-yellow)',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.75rem',
            }}
          >
            <ShieldCheck size={16} />
            Frontend Admin Console (Ready for Firebase)
          </div>

          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.75rem', color: '#f5f5f5' }}>
            Welcome, <span className="text-yellow">Monir Hossen Santho</span>
          </h1>

          <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', fontSize: '1rem', lineHeight: 1.6 }}>
            Manage your AI Creative Designer & Developer portfolio content in real-time. Changes made here persist in your local browser state and will immediately update the live preview.
          </p>

          <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <button
              onClick={onBackToSite}
              className="btn btn-primary btn-sm"
            >
              <Eye size={16} />
              View Live Portfolio
            </button>

            <button
              onClick={handleReset}
              className="btn btn-secondary btn-sm"
              title="Reset all content to original defaults"
            >
              <RotateCcw size={15} />
              Reset to Defaults
            </button>
          </div>
        </div>
      </div>

      {/* Quick Statistics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
          marginBottom: '2.5rem',
        }}
      >
        <div className="admin-card" style={{ padding: '1.5rem', margin: 0 }}>
          <div style={{ color: 'var(--accent-yellow)', marginBottom: '0.5rem' }}>
            <Terminal size={24} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f5f5f5' }}>
            {content.skills.length}
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Configured AI Skills
          </div>
        </div>

        <div className="admin-card" style={{ padding: '1.5rem', margin: 0 }}>
          <div style={{ color: 'var(--accent-yellow)', marginBottom: '0.5rem' }}>
            <FolderGit2 size={24} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f5f5f5' }}>
            {content.portfolio.length}
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Active Google Drive Folders
          </div>
        </div>

        <div className="admin-card" style={{ padding: '1.5rem', margin: 0 }}>
          <div style={{ color: 'var(--accent-yellow)', marginBottom: '0.5rem' }}>
            <Sparkles size={24} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f5f5f5' }}>
            {content.hero.rotatingSubheadings ? content.hero.rotatingSubheadings.length : 5}
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Hero Rotating Titles
          </div>
        </div>

        <div className="admin-card" style={{ padding: '1.5rem', margin: 0 }}>
          <div style={{ color: 'var(--accent-yellow)', marginBottom: '0.5rem' }}>
            <Mail size={24} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f5f5f5' }}>
            2
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Direct Contact Channels
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', color: '#f5f5f5' }}>
        Content Management Sections
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <div
          className="admin-card"
          onClick={() => setActiveTab('hero')}
          style={{
            margin: 0,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-yellow)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: '#f5f5f5' }}>Hero Section</h3>
            <ArrowRight size={18} color="var(--accent-yellow)" />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Edit main headline, dynamic rotating skill subtitles, tagline, and CTA button text.
          </p>
        </div>

        <div
          className="admin-card"
          onClick={() => setActiveTab('about')}
          style={{
            margin: 0,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-yellow)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: '#f5f5f5' }}>About Section</h3>
            <ArrowRight size={18} color="var(--accent-yellow)" />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Edit bio narrative paragraphs and key workflow highlight counters.
          </p>
        </div>

        <div
          className="admin-card"
          onClick={() => setActiveTab('skills')}
          style={{
            margin: 0,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-yellow)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: '#f5f5f5' }}>Skills & Services</h3>
            <ArrowRight size={18} color="var(--accent-yellow)" />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Manage the 5 core AI capabilities, titles, icons, and descriptions.
          </p>
        </div>

        <div
          className="admin-card"
          onClick={() => setActiveTab('portfolio')}
          style={{
            margin: 0,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-yellow)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: '#f5f5f5' }}>Portfolio Links</h3>
            <ArrowRight size={18} color="var(--accent-yellow)" />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Update the Google Drive category links (UI/UX, Graphic Design, UGC Ads).
          </p>
        </div>

        <div
          className="admin-card"
          onClick={() => setActiveTab('contact')}
          style={{
            margin: 0,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-yellow)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: '#f5f5f5' }}>Contact Details</h3>
            <ArrowRight size={18} color="var(--accent-yellow)" />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Configure official email address and WhatsApp number for instant chats.
          </p>
        </div>

        <div
          className="admin-card"
          onClick={() => setActiveTab('account')}
          style={{
            margin: 0,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-yellow)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: '#f5f5f5' }}>Account Settings</h3>
            <ArrowRight size={18} color="var(--accent-yellow)" />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Update administrator login credentials and security configuration.
          </p>
        </div>
      </div>
    </div>
  );
}
