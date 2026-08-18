import React from 'react';
import { useContent } from '../context/ContentContext';
import { 
  Terminal, 
  CodeXml, 
  Layout, 
  Palette, 
  Sparkles, 
  Layers, 
  Zap, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

const iconMap = {
  Terminal: Terminal,
  CodeXml: CodeXml,
  Layout: Layout,
  Palette: Palette,
  Sparkles: Sparkles,
  Layers: Layers,
  Zap: Zap,
};

export default function Skills() {
  const { content } = useContent();
  const { skills } = content;

  return (
    <section id="skills" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <div className="section-tag">
            <Zap size={14} />
            Core Capabilities
          </div>
          <h2 className="section-title">
            Directed <span className="text-yellow">AI Skillset</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            A curated suite of technical and creative disciplines executed through strategic AI orchestration and prompt architectures.
          </p>
        </div>

        {/* 5 Skills Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {skills.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Sparkles;
            
            return (
              <div
                key={skill.id || index}
                className="glass-card"
                style={{
                  padding: '2.25rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Index watermarked number */}
                <div
                  style={{
                    position: 'absolute',
                    top: '1.25rem',
                    right: '1.5rem',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: 'rgba(255, 255, 255, 0.04)',
                    pointerEvents: 'none',
                    userSelect: 'none',
                    lineHeight: 1,
                  }}
                >
                  0{index + 1}
                </div>

                <div>
                  {/* Icon with yellow accent badge */}
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      background: 'rgba(255, 212, 0, 0.1)',
                      border: '1px solid rgba(255, 212, 0, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-yellow)',
                      marginBottom: '1.5rem',
                      boxShadow: '0 0 15px rgba(255, 212, 0, 0.15)',
                    }}
                  >
                    <IconComponent size={26} />
                  </div>

                  {/* Skill Tag / Badge */}
                  {skill.tag && (
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 700,
                        color: 'var(--accent-yellow)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {skill.tag}
                    </div>
                  )}

                  {/* Skill Title */}
                  <h3
                    style={{
                      fontSize: '1.45rem',
                      fontWeight: 700,
                      color: '#f5f5f5',
                      marginBottom: '0.85rem',
                      lineHeight: 1.25,
                    }}
                  >
                    {skill.title}
                  </h3>

                  {/* Skill Description */}
                  <p
                    style={{
                      fontSize: '0.98rem',
                      lineHeight: 1.65,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {skill.desc}
                  </p>
                </div>

                {/* Bottom interactive indicator */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'var(--accent-yellow)',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                    paddingTop: '1.25rem',
                  }}
                >
                  <CheckCircle2 size={16} />
                  <span>Production Ready</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
