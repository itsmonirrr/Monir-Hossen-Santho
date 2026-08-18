import React from 'react';
import { useContent } from '../context/ContentContext';
import { 
  FolderGit2, 
  ArrowRight, 
  Layers, 
  Image as ImageIcon, 
  Video, 
  FolderOpen,
  Code,
  Palette,
  Sparkles,
  Globe,
  Terminal,
  Bot,
  Film,
  Music,
  Cpu,
  Flame,
  ExternalLink
} from 'lucide-react';

const portfolioIcons = {
  FolderOpen: FolderOpen,
  Layers: Layers,
  Image: ImageIcon,
  Video: Video,
  Code: Code,
  Palette: Palette,
  Sparkles: Sparkles,
  Globe: Globe,
  Terminal: Terminal,
  Bot: Bot,
  Film: Film,
  Music: Music,
  Cpu: Cpu,
  Flame: Flame,
};

export default function Portfolio() {
  const { content } = useContent();
  const { portfolio, portfolioSection } = content;

  const sectionTag = portfolioSection?.tag || 'Featured Repositories';
  const sectionTitle = portfolioSection?.title || 'Explore My Work';
  const sectionSubheading = portfolioSection?.subheading || 'Curated Google Drive collections and project showcases of live UI/UX interfaces, graphic design assets, and high-impact UGC video ads directed via AI.';

  return (
    <section id="portfolio" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <div className="section-tag">
            <FolderGit2 size={14} />
            {sectionTag}
          </div>
          <h2 className="section-title">
            {sectionTitle.includes(' ') ? (
              <>
                {sectionTitle.split(' ').slice(0, -2).join(' ')}{' '}
                <span className="text-yellow">{sectionTitle.split(' ').slice(-2).join(' ')}</span>
              </>
            ) : (
              <span className="text-yellow">{sectionTitle}</span>
            )}
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            {sectionSubheading}
          </p>
        </div>

        {/* Dynamic Portfolio Category Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
          }}
        >
          {portfolio.map((item, index) => {
            const Icon = portfolioIcons[item.icon] || FolderOpen;
            const buttonLabel = item.buttonText || 'View Folder';

            return (
              <div
                key={item.id || index}
                className="glass-card"
                style={{
                  padding: '2.5rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '2rem',
                  position: 'relative',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  background: 'linear-gradient(180deg, rgba(22, 22, 22, 0.9) 0%, rgba(14, 14, 14, 0.95) 100%)',
                }}
              >
                {/* Visual Top Glow / Accent Stripe */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, transparent, var(--accent-yellow), transparent)',
                    opacity: 0.8,
                  }}
                />

                <div>
                  {/* Category Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.75rem',
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '16px',
                        background: 'rgba(255, 212, 0, 0.12)',
                        border: '1px solid rgba(255, 212, 0, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent-yellow)',
                        boxShadow: '0 0 20px rgba(255, 212, 0, 0.15)',
                      }}
                    >
                      <Icon size={28} />
                    </div>

                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 700,
                        color: 'var(--accent-yellow)',
                        background: 'rgba(255, 212, 0, 0.08)',
                        border: '1px solid var(--accent-yellow-border)',
                        padding: '4px 12px',
                        borderRadius: '9999px',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.badge || 'Drive Folder'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: '1.75rem',
                      fontWeight: 700,
                      color: '#f5f5f5',
                      marginBottom: '1rem',
                      lineHeight: 1.2,
                    }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '1rem',
                      lineHeight: 1.65,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {item.desc}
                  </p>
                </div>

                {/* Direct Google Drive / Destination Link Button */}
                <div style={{ paddingTop: '1rem' }}>
                  <a
                    href={item.folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      padding: '1rem 1.5rem',
                      fontSize: '1rem',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{buttonLabel}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <ArrowRight size={18} />
                    </div>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
