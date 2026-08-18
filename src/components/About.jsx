import React from 'react';
import { useContent } from '../context/ContentContext';
import { User, Cpu, Sparkles, CheckCircle, Zap, ShieldCheck } from 'lucide-react';

export default function About() {
  const { content } = useContent();
  const { about } = content;

  return (
    <section id="about" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag">
            <User size={14} />
            About Santho
          </div>
          <h2 className="section-title">
            Architecting With <span className="text-yellow">Artificial Intelligence</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Bridging vision and execution by directing next-generation AI models to build production-grade web systems and creatives.
          </p>
        </div>

        {/* Content Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'stretch',
            marginBottom: '4.5rem',
          }}
        >
          {/* Left Column: Visual Bio Card */}
          <div
            className="glass-card"
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Subtle corner badge */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '120px',
                height: '120px',
                background: 'radial-gradient(circle at top right, rgba(255, 212, 0, 0.15), transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--accent-yellow)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '1rem',
                }}
              >
                <Cpu size={16} />
                AI-Native Philosophy
              </div>

              <h3
                style={{
                  fontSize: '1.75rem',
                  lineHeight: 1.25,
                  marginBottom: '1.5rem',
                  color: '#f5f5f5',
                }}
              >
                "Directing AI isn't just about typing prompts — it is about structural vision, systems thinking, and aesthetic precision."
              </h3>
            </div>

            <div
              style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: 'var(--accent-yellow)',
                  color: '#0A0A0A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                MHS
              </div>
              <div>
                <div style={{ fontWeight: 700, color: '#f5f5f5', fontSize: '1rem' }}>
                  Monir Hossen Santho
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--accent-yellow)' }}>
                  AI Creative Designer & Developer
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Bio Paragraphs */}
          <div
            className="glass-card"
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '1.25rem',
            }}
          >
            {about.paragraphs && about.paragraphs.map((p, idx) => (
              <p
                key={idx}
                style={{
                  fontSize: '1.05rem',
                  lineHeight: 1.75,
                  color: 'var(--text-secondary)',
                }}
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Highlight Stats Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {about.stats && about.stats.map((stat) => (
            <div
              key={stat.id || stat.label}
              className="glass-card"
              style={{
                padding: '2rem 1.75rem',
                textAlign: 'center',
                border: '1px solid rgba(255, 212, 0, 0.15)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2.75rem',
                  fontWeight: 800,
                  color: 'var(--accent-yellow)',
                  lineHeight: 1,
                  marginBottom: '0.75rem',
                  textShadow: '0 0 20px rgba(255, 212, 0, 0.3)',
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: '#f5f5f5',
                  marginBottom: '0.35rem',
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                }}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
