import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Mail, MessageSquare, Send, Check, Copy, ArrowUpRight, MessageCircle } from 'lucide-react';

export default function Contact() {
  const { content, showToast } = useContent();
  const { contact } = content;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      showToast('Email copied to clipboard!');
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedWhatsApp(true);
      showToast('WhatsApp number copied!');
      setTimeout(() => setCopiedWhatsApp(false), 2000);
    }
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative' }}>
      
      {/* Background ambient glow behind contact */}
      <div
        className="ambient-glow"
        style={{
          width: '600px',
          height: '600px',
          bottom: '0%',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'pulseGlow 6s ease-in-out infinite alternate',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag">
            <Send size={14} />
            Direct Communication
          </div>
          <h2 className="section-title">
            Let's Build <span className="text-yellow">Something Together</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            {contact.subheading || "Have a project in mind or looking for an AI-native designer & developer? Reach out directly via Email or WhatsApp."}
          </p>
        </div>

        {/* Large Conversion Contact Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            maxWidth: '960px',
            margin: '0 auto 4rem auto',
          }}
        >
          {/* Email Card */}
          <div
            className="glass-card"
            style={{
              padding: '2.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.75rem',
              border: '1px solid rgba(255, 212, 0, 0.25)',
              background: 'linear-gradient(180deg, rgba(24, 24, 24, 0.95) 0%, rgba(14, 14, 14, 0.95) 100%)',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 25px rgba(255, 212, 0, 0.1)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.5rem',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: 'rgba(255, 212, 0, 0.15)',
                    color: 'var(--accent-yellow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(255, 212, 0, 0.2)',
                  }}
                >
                  <Mail size={28} />
                </div>

                <button
                  onClick={() => copyToClipboard(contact.email, 'email')}
                  title="Copy email address"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  {copiedEmail ? <Check size={14} color="#FFD400" /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <span
                style={{
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-heading)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--text-muted)',
                  fontWeight: 700,
                  display: 'block',
                  marginBottom: '0.35rem',
                }}
              >
                Official Email
              </span>

              <div
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: '#f5f5f5',
                  wordBreak: 'break-all',
                }}
              >
                {contact.email}
              </div>
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.02rem',
              }}
            >
              <span>Send Email</span>
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* WhatsApp Card */}
          <div
            className="glass-card"
            style={{
              padding: '2.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.75rem',
              border: '1px solid rgba(255, 212, 0, 0.25)',
              background: 'linear-gradient(180deg, rgba(24, 24, 24, 0.95) 0%, rgba(14, 14, 14, 0.95) 100%)',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 25px rgba(255, 212, 0, 0.1)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.5rem',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: 'rgba(255, 212, 0, 0.15)',
                    color: 'var(--accent-yellow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(255, 212, 0, 0.2)',
                  }}
                >
                  <MessageCircle size={28} />
                </div>

                <button
                  onClick={() => copyToClipboard(contact.whatsappNumber, 'whatsapp')}
                  title="Copy WhatsApp Number"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  {copiedWhatsApp ? <Check size={14} color="#FFD400" /> : <Copy size={14} />}
                  <span>{copiedWhatsApp ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <span
                style={{
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-heading)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--text-muted)',
                  fontWeight: 700,
                  display: 'block',
                  marginBottom: '0.35rem',
                }}
              >
                Instant WhatsApp Chat
              </span>

              <div
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: '#f5f5f5',
                }}
              >
                {contact.whatsappNumber}
              </div>
            </div>

            <a
              href={contact.whatsappUrl || `https://wa.me/8801764563637`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.02rem',
              }}
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
