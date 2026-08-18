import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Save, Mail, MessageCircle, ExternalLink } from 'lucide-react';

export default function EditContact() {
  const { content, updateContact } = useContent();
  const [formData, setFormData] = useState({
    heading: content.contact.heading || "Let's Build Something Together",
    subheading: content.contact.subheading || '',
    email: content.contact.email || 'itsmonirrr@gmail.com',
    whatsappNumber: content.contact.whatsappNumber || '01764563637'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateContact(formData);
  };

  // Preview WhatsApp link calculation
  const cleanNumber = formData.whatsappNumber.replace(/[^0-9]/g, '');
  const previewWaNumber = cleanNumber.startsWith('01') 
    ? '88' + cleanNumber 
    : cleanNumber.startsWith('1') 
    ? '880' + cleanNumber 
    : cleanNumber;
  const previewWaUrl = `https://wa.me/${previewWaNumber}`;

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem', color: '#f5f5f5' }}>
          Edit Contact Info
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Update the direct email address and WhatsApp contact channel for client inquiries.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="admin-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-yellow)' }}>
            Section Titles & Copy
          </h2>

          <div className="admin-field-group">
            <label className="admin-label" htmlFor="contact-heading">
              Main Section Heading
            </label>
            <input
              id="contact-heading"
              type="text"
              className="admin-input"
              value={formData.heading}
              onChange={(e) => setFormData({ ...formData, heading: e.target.value })}
              required
            />
          </div>

          <div className="admin-field-group">
            <label className="admin-label" htmlFor="contact-subheading">
              Supporting Subheading
            </label>
            <textarea
              id="contact-subheading"
              rows={2}
              className="admin-textarea"
              value={formData.subheading}
              onChange={(e) => setFormData({ ...formData, subheading: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="admin-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-yellow)' }}>
            Direct Contact Endpoints
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div className="admin-field-group">
              <label className="admin-label" htmlFor="contact-email">
                Official Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="contact-email"
                  type="email"
                  className="admin-input"
                  style={{ paddingLeft: '2.5rem' }}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <Mail
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--accent-yellow)',
                  }}
                />
              </div>
            </div>

            <div className="admin-field-group">
              <label className="admin-label" htmlFor="contact-whatsapp">
                WhatsApp Phone Number
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="contact-whatsapp"
                  type="text"
                  className="admin-input"
                  style={{ paddingLeft: '2.5rem' }}
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  placeholder="01764563637"
                  required
                />
                <MessageCircle
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--accent-yellow)',
                  }}
                />
              </div>

              <div style={{ marginTop: '0.65rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Generated Direct Link: {' '}
                <a
                  href={previewWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent-yellow)', textDecoration: 'underline' }}
                >
                  {previewWaUrl}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={18} />
            Save Contact Details
          </button>
        </div>
      </form>
    </div>
  );
}
