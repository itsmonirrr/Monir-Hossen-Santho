import React from 'react';
import { useContent } from '../context/ContentContext';
import { Mail, MessageCircle, Shield, ArrowUp, Sparkles } from 'lucide-react';

export default function Footer({ onNavigateToAdmin }) {
  const { content } = useContent();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: '#0a0a0a',
        borderTop: '1px solid rgba(255, 212, 0, 0.25)',
        padding: '3rem 0 2rem 0',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          {/* Left Brand Identity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'var(--accent-yellow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0A0A0A',
                fontWeight: 800,
                fontSize: '1rem',
                fontFamily: 'var(--font-heading)',
              }}
            >
              M
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: '#f5f5f5',
                }}
              >
                Monir Hossen Santho
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--accent-yellow)',
                  fontWeight: 500,
                }}
              >
                AI Creative Designer & Developer
              </div>
            </div>
          </div>

          {/* Social / Contact Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href={`mailto:${content.contact.email}`}
              title="Email Santho"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f5f5f5',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-yellow)';
                e.currentTarget.style.borderColor = 'var(--accent-yellow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#f5f5f5';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <Mail size={18} />
            </a>

            <a
              href={content.contact.whatsappUrl || `https://wa.me/8801764563637`}
              target="_blank"
              rel="noopener noreferrer"
              title="Chat on WhatsApp"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f5f5f5',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-yellow)';
                e.currentTarget.style.borderColor = 'var(--accent-yellow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#f5f5f5';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <MessageCircle size={18} />
            </a>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              title="Scroll to top"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f5f5f5',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-yellow)';
                e.currentTarget.style.borderColor = 'var(--accent-yellow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#f5f5f5';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom Legal & Admin Access */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1.5rem',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            © {currentYear} Monir Hossen Santho. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} color="var(--accent-yellow)" />
              Powered by AI Workflows
            </span>

            {/* Subtle Admin Panel Entry Point */}
            <button
              onClick={onNavigateToAdmin}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                fontSize: '0.82rem',
                transition: 'color var(--transition-fast)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-yellow)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <Shield size={14} />
              Admin Portal
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
