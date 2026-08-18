import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Save, Plus, Trash2 } from 'lucide-react';

export default function EditAbout() {
  const { content, updateAbout } = useContent();
  const [formData, setFormData] = useState({
    tag: content.about.tag || 'Next-Gen Creative Workflow',
    title: content.about.title || 'Directing AI to Engineer the Future of Digital Creation',
    paragraphs: [...(content.about.paragraphs || [])],
    stats: [...(content.about.stats || [])]
  });

  const [newParagraph, setNewParagraph] = useState('');

  const handleParagraphChange = (index, val) => {
    const updated = [...formData.paragraphs];
    updated[index] = val;
    setFormData({ ...formData, paragraphs: updated });
  };

  const handleAddParagraph = () => {
    if (!newParagraph.trim()) return;
    setFormData({
      ...formData,
      paragraphs: [...formData.paragraphs, newParagraph.trim()]
    });
    setNewParagraph('');
  };

  const handleRemoveParagraph = (index) => {
    if (formData.paragraphs.length <= 1) {
      alert('You must have at least one bio paragraph.');
      return;
    }
    const updated = formData.paragraphs.filter((_, i) => i !== index);
    setFormData({ ...formData, paragraphs: updated });
  };

  const handleStatChange = (index, field, val) => {
    const updatedStats = [...formData.stats];
    updatedStats[index] = { ...updatedStats[index], [field]: val };
    setFormData({ ...formData, stats: updatedStats });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAbout(formData);
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem', color: '#f5f5f5' }}>
          Edit About Section
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Update your professional bio narrative, positioning statement, and highlight stats.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="admin-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-yellow)' }}>
            Header & Narrative Paragraphs
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div className="admin-field-group">
              <label className="admin-label" htmlFor="about-tag">
                Section Tag
              </label>
              <input
                id="about-tag"
                type="text"
                className="admin-input"
                value={formData.tag}
                onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                required
              />
            </div>

            <div className="admin-field-group">
              <label className="admin-label" htmlFor="about-title">
                Section Sub-Title
              </label>
              <input
                id="about-title"
                type="text"
                className="admin-input"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <label className="admin-label">
              Professional Bio Paragraphs
            </label>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {formData.paragraphs.map((p, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#0d0d0d',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--accent-yellow)', fontSize: '0.85rem', fontWeight: 700 }}>
                      Paragraph #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveParagraph(idx)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#f87171',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.8rem',
                      }}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    className="admin-textarea"
                    value={p}
                    onChange={(e) => handleParagraphChange(idx, e.target.value)}
                    required
                  />
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <textarea
                rows={3}
                className="admin-textarea"
                placeholder="Write an additional paragraph..."
                value={newParagraph}
                onChange={(e) => setNewParagraph(e.target.value)}
              />
              <div>
                <button
                  type="button"
                  onClick={handleAddParagraph}
                  className="btn btn-secondary btn-sm"
                >
                  <Plus size={16} />
                  Add Paragraph
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--accent-yellow)' }}>
            Highlight Counters & Workflow Badges
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Featured stat metrics displayed in the highlight grid below the about section.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {formData.stats.map((stat, idx) => (
              <div
                key={stat.id || idx}
                style={{
                  background: '#0d0d0d',
                  padding: '1.25rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div className="admin-field-group" style={{ marginBottom: '0.75rem' }}>
                  <label className="admin-label">Stat / Number</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={stat.number}
                    onChange={(e) => handleStatChange(idx, 'number', e.target.value)}
                    required
                  />
                </div>

                <div className="admin-field-group" style={{ marginBottom: '0.75rem' }}>
                  <label className="admin-label">Main Label</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={stat.label}
                    onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                    required
                  />
                </div>

                <div className="admin-field-group" style={{ marginBottom: 0 }}>
                  <label className="admin-label">Subtext / Note</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={stat.sub}
                    onChange={(e) => handleStatChange(idx, 'sub', e.target.value)}
                    required
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={18} />
            Save About Changes
          </button>
        </div>
      </form>
    </div>
  );
}
