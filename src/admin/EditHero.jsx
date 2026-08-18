import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Save, Plus, Trash2, RotateCcw, ArrowUp, ArrowDown } from 'lucide-react';

export default function EditHero() {
  const { content, updateHero } = useContent();
  const [formData, setFormData] = useState({
    headline: content.hero.headline || "Hi, I'm Monir Hossen Santho",
    tagline: content.hero.tagline || '',
    primaryCtaText: content.hero.primaryCtaText || 'View My Work',
    secondaryCtaText: content.hero.secondaryCtaText || 'Contact Me',
    rotatingSubheadings: [...(content.hero.rotatingSubheadings || [
      "AI Prompt Engineer",
      "AI Website Developer",
      "AI UI/UX Designer",
      "AI Graphic Designer",
      "AI UGC Ad Creator"
    ])]
  });

  const [newSubheading, setNewSubheading] = useState('');

  const handleSubheadingChange = (index, val) => {
    const updated = [...formData.rotatingSubheadings];
    updated[index] = val;
    setFormData({ ...formData, rotatingSubheadings: updated });
  };

  const handleAddSubheading = () => {
    if (!newSubheading.trim()) return;
    setFormData({
      ...formData,
      rotatingSubheadings: [...formData.rotatingSubheadings, newSubheading.trim()]
    });
    setNewSubheading('');
  };

  const handleRemoveSubheading = (index) => {
    if (formData.rotatingSubheadings.length <= 1) {
      alert('You must have at least one rotating subtitle.');
      return;
    }
    const updated = formData.rotatingSubheadings.filter((_, i) => i !== index);
    setFormData({ ...formData, rotatingSubheadings: updated });
  };

  const handleMoveSubheading = (index, direction) => {
    const updated = [...formData.rotatingSubheadings];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= updated.length) return;
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setFormData({ ...formData, rotatingSubheadings: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateHero(formData);
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem', color: '#f5f5f5' }}>
          Edit Hero Section
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Customize your hero headline, rotating skill subheadings, bio tagline, and call-to-action buttons.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="admin-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-yellow)' }}>
            Main Headlines & CTAs
          </h2>

          <div className="admin-field-group">
            <label className="admin-label" htmlFor="hero-headline">
              Main Headline
            </label>
            <input
              id="hero-headline"
              type="text"
              className="admin-input"
              value={formData.headline}
              onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
              required
            />
          </div>

          <div className="admin-field-group">
            <label className="admin-label" htmlFor="hero-tagline">
              Supporting Tagline
            </label>
            <textarea
              id="hero-tagline"
              rows={3}
              className="admin-textarea"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div className="admin-field-group">
              <label className="admin-label" htmlFor="primary-cta">
                Primary CTA Button Text
              </label>
              <input
                id="primary-cta"
                type="text"
                className="admin-input"
                value={formData.primaryCtaText}
                onChange={(e) => setFormData({ ...formData, primaryCtaText: e.target.value })}
                required
              />
            </div>

            <div className="admin-field-group">
              <label className="admin-label" htmlFor="secondary-cta">
                Secondary CTA Button Text
              </label>
              <input
                id="secondary-cta"
                type="text"
                className="admin-input"
                value={formData.secondaryCtaText}
                onChange={(e) => setFormData({ ...formData, secondaryCtaText: e.target.value })}
                required
              />
            </div>
          </div>
        </div>

        {/* Rotating Subheadings List */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--accent-yellow)' }}>
            Rotating Subheading Titles
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            These animated titles cycle continuously with a typewriter reveal in the hero section.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {formData.rotatingSubheadings.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  background: '#0d0d0d',
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <span style={{ color: 'var(--accent-yellow)', fontWeight: 700, width: '24px' }}>
                  #{idx + 1}
                </span>

                <input
                  type="text"
                  className="admin-input"
                  value={item}
                  onChange={(e) => handleSubheadingChange(idx, e.target.value)}
                  style={{ margin: 0 }}
                  required
                />

                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMoveSubheading(idx, -1)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: 'none',
                      color: idx === 0 ? '#444' : '#fff',
                      padding: '6px',
                      borderRadius: '6px',
                      cursor: idx === 0 ? 'not-allowed' : 'pointer',
                    }}
                    title="Move Up"
                  >
                    <ArrowUp size={16} />
                  </button>

                  <button
                    type="button"
                    disabled={idx === formData.rotatingSubheadings.length - 1}
                    onClick={() => handleMoveSubheading(idx, 1)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: 'none',
                      color: idx === formData.rotatingSubheadings.length - 1 ? '#444' : '#fff',
                      padding: '6px',
                      borderRadius: '6px',
                      cursor: idx === formData.rotatingSubheadings.length - 1 ? 'not-allowed' : 'pointer',
                    }}
                    title="Move Down"
                  >
                    <ArrowDown size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemoveSubheading(idx)}
                    style={{
                      background: 'rgba(239, 68, 68, 0.15)',
                      border: 'none',
                      color: '#f87171',
                      padding: '6px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                    title="Remove title"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Rotating Subheading */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <input
              type="text"
              className="admin-input"
              value={newSubheading}
              onChange={(e) => setNewSubheading(e.target.value)}
              placeholder="e.g. AI Workflow Specialist"
              style={{ margin: 0 }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSubheading();
                }
              }}
            />
            <button
              type="button"
              onClick={handleAddSubheading}
              className="btn btn-secondary btn-sm"
              style={{ whiteSpace: 'nowrap' }}
            >
              <Plus size={16} />
              Add Title
            </button>
          </div>
        </div>

        {/* Save Button Bar */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={18} />
            Save Hero Changes
          </button>
        </div>
      </form>
    </div>
  );
}
