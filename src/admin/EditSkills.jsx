import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Save, Plus, Trash2, ArrowUp, ArrowDown, Sparkles } from 'lucide-react';

const availableIcons = ['Terminal', 'CodeXml', 'Layout', 'Palette', 'Sparkles', 'Layers', 'Zap'];

export default function EditSkills() {
  const { content, updateSkills } = useContent();
  const [skills, setSkills] = useState([...content.skills]);

  const handleFieldChange = (index, field, value) => {
    const updated = [...skills];
    updated[index] = { ...updated[index], [field]: value };
    setSkills(updated);
  };

  const handleMove = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= skills.length) return;
    const updated = [...skills];
    const temp = updated[index];
    updated[index] = updated[target];
    updated[target] = temp;
    setSkills(updated);
  };

  const handleRemove = (index) => {
    if (skills.length <= 1) {
      alert('You must have at least one skill card.');
      return;
    }
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleAdd = () => {
    const newSkill = {
      id: `skill-${Date.now()}`,
      title: 'New AI Capability',
      desc: 'Description of the AI-directed workflow and deliverable output.',
      icon: 'Sparkles',
      tag: 'Custom Skill'
    };
    setSkills([...skills, newSkill]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSkills(skills);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem', color: '#f5f5f5' }}>
            Edit Skills & Services
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage the core 5 AI capabilities displayed on your public portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="btn btn-secondary btn-sm"
        >
          <Plus size={16} />
          Add New Skill
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {skills.map((skill, index) => (
            <div
              key={skill.id || index}
              className="admin-card"
              style={{
                margin: 0,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: '#141414',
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
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                  <span style={{ fontWeight: 600, color: '#f5f5f5' }}>
                    {skill.title || 'Untitled Skill'}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '4px' }}>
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
                    <ArrowUp size={16} />
                  </button>

                  <button
                    type="button"
                    disabled={index === skills.length - 1}
                    onClick={() => handleMove(index, 1)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: 'none',
                      color: index === skills.length - 1 ? '#444' : '#fff',
                      padding: '6px',
                      borderRadius: '6px',
                      cursor: index === skills.length - 1 ? 'not-allowed' : 'pointer',
                    }}
                    title="Move Down"
                  >
                    <ArrowDown size={16} />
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
                    title="Delete skill"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Card Inputs */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label">Skill Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={skill.title}
                    onChange={(e) => handleFieldChange(index, 'title', e.target.value)}
                    required
                  />
                </div>

                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label">Pill / Tag</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={skill.tag || ''}
                    onChange={(e) => handleFieldChange(index, 'tag', e.target.value)}
                  />
                </div>

                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label">Icon Style</label>
                  <select
                    className="admin-input"
                    value={skill.icon}
                    onChange={(e) => handleFieldChange(index, 'icon', e.target.value)}
                  >
                    {availableIcons.map((ico) => (
                      <option key={ico} value={ico}>
                        {ico}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-field-group" style={{ margin: 0 }}>
                <label className="admin-label">Description (1-2 lines)</label>
                <textarea
                  rows={2}
                  className="admin-textarea"
                  value={skill.desc}
                  onChange={(e) => handleFieldChange(index, 'desc', e.target.value)}
                  required
                />
              </div>
            </div>
          ))}
        </div>

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={18} />
            Save Skills Changes
          </button>
        </div>
      </form>
    </div>
  );
}
