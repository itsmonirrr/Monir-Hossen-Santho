import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { ArrowRight, Sparkles, ChevronDown, Bot, Terminal, Eye, Layers } from 'lucide-react';

export default function Hero() {
  const { content } = useContent();
  const { hero } = content;

  // Dynamic Typewriter / Rotating Skill Text
  const [subheadingIndex, setSubheadingIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(90);

  const subheadings = hero.rotatingSubheadings && hero.rotatingSubheadings.length > 0
    ? hero.rotatingSubheadings
    : [
        "AI Prompt Engineer",
        "AI Website Developer",
        "AI UI/UX Designer",
        "AI Graphic Designer",
        "AI UGC Ad Creator"
      ];

  useEffect(() => {
    const currentFullText = subheadings[subheadingIndex % subheadings.length];

    const handleType = () => {
      if (!isDeleting) {
        // Typing forward
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        setTypingSpeed(80);

        if (displayedText.length + 1 === currentFullText.length) {
          // Pause at end of word
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting backward
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        setTypingSpeed(45);

        if (displayedText.length === 0) {
          setIsDeleting(false);
          setSubheadingIndex((prev) => (prev + 1) % subheadings.length);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, subheadingIndex, subheadings, typingSpeed]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        paddingTop: 'calc(var(--navbar-height) + 2rem)',
        paddingBottom: '5rem',
        overflow: 'hidden',
      }}
    >
      {/* Background Ambient Glows */}
      <div
        className="ambient-glow"
        style={{
          width: '500px',
          height: '500px',
          top: '15%',
          right: '5%',
          animation: 'pulseGlow 6s ease-in-out infinite alternate',
        }}
      />
      <div
        className="ambient-glow"
        style={{
          width: '400px',
          height: '400px',
          bottom: '10%',
          left: '0%',
          animation: 'pulseGlow 8s ease-in-out infinite alternate-reverse',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          
          {/* Status Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 212, 0, 0.08)',
              border: '1px solid var(--accent-yellow-border)',
              padding: '6px 16px',
              borderRadius: '9999px',
              marginBottom: '1.75rem',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-yellow)',
                boxShadow: '0 0 10px var(--accent-yellow)',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--accent-yellow)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              AI-First Creative & Developer
            </span>
          </div>

          {/* Main Headline */}
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6.5vw, 4.8rem)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.035em',
              marginBottom: '1.25rem',
              color: '#F5F5F5',
            }}
          >
            {hero.headline}
          </h1>

          {/* Dynamic Cycling Skill Subheading */}
          <div
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.75rem)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              color: 'var(--accent-yellow)',
              marginBottom: '1.75rem',
              minHeight: '1.3em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textShadow: '0 0 25px rgba(255, 212, 0, 0.3)',
            }}
          >
            <span>{displayedText}</span>
            <span className="typewriter-cursor" />
          </div>

          {/* Supporting Tagline */}
          <p
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              maxWidth: '720px',
              margin: '0 auto 2.5rem auto',
            }}
          >
            {hero.tagline}
          </p>

          {/* Hero CTAs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '3.5rem',
            }}
          >
            <button
              onClick={() => scrollTo('portfolio')}
              className="btn btn-primary btn-lg"
            >
              {hero.primaryCtaText || 'View My Work'}
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="btn btn-secondary btn-lg"
            >
              {hero.secondaryCtaText || 'Contact Me'}
            </button>
          </div>

          {/* Quick Pillars Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              maxWidth: '820px',
              margin: '0 auto',
            }}
          >
            <div
              className="glass-card"
              style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--accent-yellow-subtle)',
                  color: 'var(--accent-yellow)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Bot size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f5f5f5' }}>
                  AI Prompt Systems
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Directed AI synthesis
                </div>
              </div>
            </div>

            <div
              className="glass-card"
              style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--accent-yellow-subtle)',
                  color: 'var(--accent-yellow)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Layers size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f5f5f5' }}>
                  Web & UI/UX
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Interactive live builds
                </div>
              </div>
            </div>

            <div
              className="glass-card"
              style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--accent-yellow-subtle)',
                  color: 'var(--accent-yellow)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Sparkles size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f5f5f5' }}>
                  Graphics & UGC Ads
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Viral visual formats
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div
            onClick={() => scrollTo('about')}
            style={{
              marginTop: '4rem',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              transition: 'color var(--transition-fast)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-yellow)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
              Scroll to explore
            </span>
            <ChevronDown size={20} style={{ animation: 'bounce 2s infinite' }} />
          </div>

        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(8px); }
          60% { transform: translateY(4px); }
        }
      `}</style>
    </section>
  );
}
