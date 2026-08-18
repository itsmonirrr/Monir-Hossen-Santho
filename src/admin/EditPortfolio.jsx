import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { 
  Save, 
  ExternalLink, 
  Plus, 
  Trash2, 
  FolderOpen, 
  Layers, 
  Image as ImageIcon, 
  Video, 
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
  ArrowUp, 
  ArrowDown, 
  Copy,
  FolderGit2
} from 'lucide-react';

const availableIcons = [
  { id: 'FolderOpen', label: 'Folder / Drive', icon: FolderOpen },
  { id: 'Layers', label: 'Layers / UI-UX', icon: Layers },
  { id: 'Image', label: 'Image / Graphics', icon: ImageIcon },
  { id: 'Video', label: 'Video / Ads', icon: Video },
  { id: 'Code', label: 'Code / Web', icon: Code },
  { id: 'Palette', label: 'Palette / Branding', icon: Palette },
  { id: 'Sparkles', label: 'Sparkles / AI', icon: Sparkles },
  { id: 'Globe', label: 'Globe / Live Site', icon: Globe },
  { id: 'Terminal', label: 'Terminal / Prompt', icon: Terminal },
  { id: 'Bot', label: 'AI Bot / Automation', icon: Bot },
  { id: 'Film', label: 'Film / UGC Reels', icon: Film },
  { id: 'Flame', label: 'Flame / High Impact', icon: Flame },
];

export default function EditPortfolio() {
  const { content, updatePortfolio } = useContent();

  const [sectionHeader, setSectionHeader] = useState({
    tag: content.portfolioSection?.tag || 'Featured Repositories',
    title: content.portfolioSection?.title || 'Explore My Work',
    subheading: content.portfolioSection?.subheading || 'Curated Google Drive collections and project showcases of live UI/UX interfaces, graphic design assets, and high-impact UGC video ads directed via AI.'
  });

  const [portfolio, setPortfolio] = useState([...content.portfolio]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    title: '',
    badge: 'Google Drive',
    desc: '',
    folderUrl: '',
    icon: 'FolderOpen',
    buttonText: 'View Folder'
  });

  const handleFieldChange = (index, field, value) => {
    const updated = [...portfolio];
    updated[index] = { ...updated[index], [field]: value };
    setPortfolio(updated);
  };

  const handleMove = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= portfolio.length) return;
    const updated = [...portfolio];
    const temp = updated[index];
    updated[index] = updated[target];
    updated[target] = temp;
    setPortfolio(updated);
  };

  const handleDuplicate = (index) => {
    const original = portfolio[index];
    const duplicate = {
      ...original,
      id: `port-${Date.now()}`,
      title: `${original.title} (Copy)`
    };
    const updated = [...portfolio];
    updated.splice(index + 1, 0, duplicate);
    setPortfolio(updated);
  };

  const handleRemove = (index) => {
    if (portfolio.length <= 1) {
      alert('You must have at least one portfolio category card.');
      return;
    }
    if (window.confirm(`Are you sure you want to remove "${portfolio[index].title || 'this card'}"?`)) {
      setPortfolio(portfolio.filter((_, i) => i !== index));
    }
  };

  const handleCreateNew = (e) => {
    e.preventDefault();
    if (!newItem.title.trim() || !newItem.folderUrl.trim()) {
      alert('Please provide a title and destination URL.');
      return;
    }

    const createdCard = {
      id: `port-${Date.now()}`,
      title: newItem.title.trim(),
      badge: newItem.badge.trim() || 'Drive Folder',
      desc: newItem.desc.trim() || 'Explore AI-directed assets and project deliverables.',
      folderUrl: newItem.folderUrl.trim(),
      icon: newItem.icon || 'FolderOpen',
      buttonText: newItem.buttonText.trim() || 'View Folder'
    };

    setPortfolio([...portfolio, createdCard]);
    setNewItem({
      title: '',
      badge: 'Google Drive',
      desc: '',
      folderUrl: '',
      icon: 'FolderOpen',
      buttonText: 'View Folder'
    });
    setShowAddForm(false);
  };

  const applyPreset = (presetType) => {
    if (presetType === 'drive') {
      setNewItem({
        title: 'New Google Drive Category',
        badge: 'Drive Folder',
        desc: 'Explore curated AI-directed production assets and deliverable source files.',
        folderUrl: 'https://drive.google.com/drive/folders/',
        icon: 'FolderOpen',
        buttonText: 'View Folder'
      });
    } else if (presetType === 'figma') {
      setNewItem({
        title: 'Figma UI/UX Prototypes',
        badge: 'Design System',
        desc: 'Interactive high-fidelity prototypes and responsive design systems built with AI workflows.',
        folderUrl: 'https://www.figma.com/@santho',
        icon: 'Layers',
        buttonText: 'Open Figma'
      });
    } else if (presetType === 'video') {
      setNewItem({
        title: 'AI UGC Video Creatives',
        badge: 'High-Impact Ads',
        desc: 'Directing AI video models to produce viral, high-converting UGC advertising campaigns.',
        folderUrl: 'https://drive.google.com/drive/folders/',
        icon: 'Video',
        buttonText: 'Watch Ads'
      });
    } else if (presetType === 'web') {
      setNewItem({
        title: 'Live Web Applications',
        badge: 'Web Systems',
        desc: 'Modern, responsive web applications engineered from scratch via AI orchestration.',
        folderUrl: 'https://github.com',
        icon: 'Code',
        buttonText: 'Explore Project'
      });
    }
    setShowAddForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePortfolio({
      items: portfolio,
      section: sectionHeader
    });
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem', color: '#f5f5f5' }}>
            Manage Portfolio Sections & Links
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Add unlimited new portfolio cards, Google Drive folders, Figma links, video reels, and organize categories.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary btn-sm"
          >
            <Plus size={16} />
            {showAddForm ? 'Close Add Form' : 'Create New Portfolio Card'}
          </button>
        </div>
      </div>

      {/* Quick Add Presets Bar */}
      <div
        className="admin-card"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 212, 0, 0.08) 0%, rgba(20, 20, 20, 0.95) 100%)',
          border: '1px solid var(--accent-yellow-border)',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--accent-yellow)', marginBottom: '2px' }}>
              ⚡ Quick Create Templates:
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Click any preset to instantly scaffold a new portfolio card with prefilled formatting.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => applyPreset('drive')}
              className="btn btn-secondary btn-sm"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
            >
              <FolderOpen size={14} color="var(--accent-yellow)" /> + Drive Folder
            </button>
            <button
              type="button"
              onClick={() => applyPreset('video')}
              className="btn btn-secondary btn-sm"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
            >
              <Video size={14} color="var(--accent-yellow)" /> + UGC Video Reel
            </button>
            <button
              type="button"
              onClick={() => applyPreset('figma')}
              className="btn btn-secondary btn-sm"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
            >
              <Layers size={14} color="var(--accent-yellow)" /> + UI/UX Project
            </button>
            <button
              type="button"
              onClick={() => applyPreset('web')}
              className="btn btn-secondary btn-sm"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
            >
              <Code size={14} color="var(--accent-yellow)" /> + Web App / Code
            </button>
          </div>
        </div>
      </div>

      {/* New Portfolio Card Creator Form */}
      {showAddForm && (
        <div
          className="admin-card"
          style={{
            border: '2px solid var(--accent-yellow)',
            background: '#161616',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), 0 0 25px rgba(255, 212, 0, 0.15)',
            marginBottom: '2.5rem',
            animation: 'fadeIn 0.25s ease-out',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} color="var(--accent-yellow)" />
              <h2 style={{ fontSize: '1.35rem', color: '#f5f5f5', margin: 0 }}>
                Create New Portfolio Section / Card
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              Cancel
            </button>
          </div>

          <form onSubmit={handleCreateNew}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <div className="admin-field-group" style={{ margin: 0 }}>
                <label className="admin-label">Card Title *</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. AI 3D Motion Graphics"
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  required
                />
              </div>

              <div className="admin-field-group" style={{ margin: 0 }}>
                <label className="admin-label">Category Badge / Tag</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. 3D & Animation"
                  value={newItem.badge}
                  onChange={(e) => setNewItem({ ...newItem, badge: e.target.value })}
                />
              </div>

              <div className="admin-field-group" style={{ margin: 0 }}>
                <label className="admin-label">Button Label</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="View Folder, Open Project..."
                  value={newItem.buttonText}
                  onChange={(e) => setNewItem({ ...newItem, buttonText: e.target.value })}
                />
              </div>
            </div>

            <div className="admin-field-group" style={{ marginBottom: '1.25rem' }}>
              <label className="admin-label">Destination Folder / Project URL *</label>
              <input
                type="url"
                className="admin-input"
                placeholder="https://drive.google.com/drive/folders/... or https://figma.com/..."
                value={newItem.folderUrl}
                onChange={(e) => setNewItem({ ...newItem, folderUrl: e.target.value })}
                required
              />
            </div>

            <div className="admin-field-group" style={{ marginBottom: '1.25rem' }}>
              <label className="admin-label">Description (What will visitors see inside?)</label>
              <textarea
                rows={2}
                className="admin-textarea"
                placeholder="High-converting AI visual assets, promotional reels, and design components..."
                value={newItem.desc}
                onChange={(e) => setNewItem({ ...newItem, desc: e.target.value })}
              />
            </div>

            <div className="admin-field-group" style={{ marginBottom: '1.75rem' }}>
              <label className="admin-label">Choose Visual Icon</label>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                  gap: '0.65rem',
                  marginTop: '0.5rem',
                }}
              >
                {availableIcons.map((ico) => {
                  const IconComp = ico.icon;
                  const isSelected = newItem.icon === ico.id;
                  return (
                    <button
                      key={ico.id}
                      type="button"
                      onClick={() => setNewItem({ ...newItem, icon: ico.id })}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '0.65rem 0.85rem',
                        borderRadius: '8px',
                        border: isSelected ? '1px solid var(--accent-yellow)' : '1px solid rgba(255, 255, 255, 0.08)',
                        background: isSelected ? 'rgba(255, 212, 0, 0.15)' : '#111',
                        color: isSelected ? 'var(--accent-yellow)' : 'var(--text-secondary)',
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <IconComp size={16} />
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {ico.label.split('/')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn btn-secondary btn-sm"
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={16} /> Add to Portfolio
              </button>
            </div>
          </form>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Section Header Settings */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--accent-yellow)' }}>
            Portfolio Section Headings
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
            <div className="admin-field-group" style={{ margin: 0 }}>
              <label className="admin-label">Section Tag</label>
              <input
                type="text"
                className="admin-input"
                value={sectionHeader.tag}
                onChange={(e) => setSectionHeader({ ...sectionHeader, tag: e.target.value })}
                required
              />
            </div>

            <div className="admin-field-group" style={{ margin: 0 }}>
              <label className="admin-label">Main Section Heading</label>
              <input
                type="text"
                className="admin-input"
                value={sectionHeader.title}
                onChange={(e) => setSectionHeader({ ...sectionHeader, title: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="admin-field-group" style={{ margin: 0 }}>
            <label className="admin-label">Section Subtitle</label>
            <textarea
              rows={2}
              className="admin-textarea"
              value={sectionHeader.subheading}
              onChange={(e) => setSectionHeader({ ...sectionHeader, subheading: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Existing Portfolio Cards List */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.35rem', color: '#f5f5f5', margin: 0 }}>
            Active Portfolio Cards ({portfolio.length})
          </h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Reorder or edit anytime
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {portfolio.map((item, index) => (
            <div
              key={item.id || index}
              className="admin-card"
              style={{
                margin: 0,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: '#141414',
                position: 'relative',
              }}
            >
              {/* Card Header & Controls */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.25rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                  paddingBottom: '0.75rem',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      background: 'rgba(255, 212, 0, 0.15)',
                      color: 'var(--accent-yellow)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                    }}
                  >
                    0{index + 1}
                  </span>
                  <span style={{ fontWeight: 700, color: '#f5f5f5', fontSize: '1.05rem' }}>
                    {item.title || 'Untitled Card'}
                  </span>
                  {item.badge && (
                    <span
                      style={{
                        fontSize: '0.72rem',
                        background: 'rgba(255, 212, 0, 0.1)',
                        color: 'var(--accent-yellow)',
                        padding: '2px 8px',
                        borderRadius: '9999px',
                        fontWeight: 600,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {item.folderUrl && (
                    <a
                      href={item.folderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                      title="Test destination link in new tab"
                    >
                      <ExternalLink size={13} /> Test Link
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDuplicate(index)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: 'none',
                      color: '#fff',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '0.78rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                    title="Duplicate this card"
                  >
                    <Copy size={13} /> Duplicate
                  </button>

                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => handleMove(index, -1)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: 'none',
                      color: index === 0 ? '#444' : '#fff',
                      padding: '6px',
                      borderRadius: '6px',
                      cursor: index === 0 ? 'not-allowed' : 'pointer',
                    }}
                    title="Move Up"
                  >
                    <ArrowUp size={15} />
                  </button>

                  <button
                    type="button"
                    disabled={index === portfolio.length - 1}
                    onClick={() => handleMove(index, 1)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: 'none',
                      color: index === portfolio.length - 1 ? '#444' : '#fff',
                      padding: '6px',
                      borderRadius: '6px',
                      cursor: index === portfolio.length - 1 ? 'not-allowed' : 'pointer',
                    }}
                    title="Move Down"
                  >
                    <ArrowDown size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    style={{
                      background: 'rgba(239, 68, 68, 0.15)',
                      border: 'none',
                      color: '#f87171',
                      padding: '6px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                    title="Delete card"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* Card Inputs */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label">Card Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={item.title}
                    onChange={(e) => handleFieldChange(index, 'title', e.target.value)}
                    required
                  />
                </div>

                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label">Badge Label</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={item.badge || ''}
                    onChange={(e) => handleFieldChange(index, 'badge', e.target.value)}
                  />
                </div>

                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label">Button Label</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={item.buttonText || 'View Folder'}
                    onChange={(e) => handleFieldChange(index, 'buttonText', e.target.value)}
                  />
                </div>

                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label">Icon</label>
                  <select
                    className="admin-input"
                    value={item.icon || 'FolderOpen'}
                    onChange={(e) => handleFieldChange(index, 'icon', e.target.value)}
                  >
                    {availableIcons.map((ico) => (
                      <option key={ico.id} value={ico.id}>
                        {ico.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-field-group" style={{ marginBottom: '1.25rem' }}>
                <label className="admin-label">Destination URL</label>
                <input
                  type="url"
                  className="admin-input"
                  value={item.folderUrl}
                  onChange={(e) => handleFieldChange(index, 'folderUrl', e.target.value)}
                  placeholder="https://drive.google.com/..."
                  required
                />
              </div>

              <div className="admin-field-group" style={{ margin: 0 }}>
                <label className="admin-label">Card Description</label>
                <textarea
                  rows={2}
                  className="admin-textarea"
                  value={item.desc}
                  onChange={(e) => handleFieldChange(index, 'desc', e.target.value)}
                  required
                />
              </div>
            </div>
          ))}
        </div>

        {/* Floating Save Button Bar */}
        <div
          style={{
            position: 'sticky',
            bottom: '20px',
            background: '#181818',
            border: '1px solid var(--accent-yellow-border)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(255,212,0,0.2)',
            borderRadius: '16px',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FolderGit2 size={18} color="var(--accent-yellow)" />
            <span style={{ fontSize: '0.92rem', color: '#f5f5f5', fontWeight: 600 }}>
              {portfolio.length} Portfolio {portfolio.length === 1 ? 'Card' : 'Cards'} Configured
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="btn btn-secondary btn-sm"
            >
              <Plus size={16} /> Add Another
            </button>
            <button type="submit" className="btn btn-primary btn-md">
              <Save size={18} />
              Save All Portfolio Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
