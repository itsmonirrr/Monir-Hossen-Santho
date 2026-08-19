import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Save, Lock, Mail, Eye, EyeOff, ShieldCheck, KeyRound } from 'lucide-react';

export default function AccountSettings() {
  const { auth, updateAccount } = useContent();
  const [email, setEmail] = useState(auth.email || 'itsmonirrr@gmail.com');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!currentPassword) {
      setErrorMessage('Please provide your current password to authorize changes.');
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setErrorMessage('New password and confirmation do not match.');
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setErrorMessage('New password must be at least 6 characters.');
      return;
    }

    try {
      const result = await updateAccount(currentPassword, email, newPassword || null);
      if (!result.success) {
        setErrorMessage(result.error);
      } else {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update credentials.');
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem', color: '#f5f5f5' }}>
          Account & Security Settings
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Manage your administrator login email and dashboard security credentials.
        </p>
      </div>

      <div style={{ maxWidth: '680px' }}>
        {errorMessage && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              color: '#fca5a5',
              padding: '0.85rem 1.25rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              marginBottom: '1.5rem',
            }}
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="admin-card">
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-yellow)' }}>
              Login Credentials
            </h2>

            <div className="admin-field-group">
              <label className="admin-label" htmlFor="account-email">
                Admin Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="account-email"
                  type="email"
                  className="admin-input"
                  style={{ paddingLeft: '2.5rem' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
              <label className="admin-label" htmlFor="account-current-password">
                Current Password <span style={{ color: '#ef4444' }}>* (Required to save changes)</span>
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="account-current-password"
                  type={showCurrentPassword ? 'text' : 'password'}
                  className="admin-input"
                  style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password to verify identity"
                  required
                />
                <KeyRound
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', color: '#f5f5f5', marginBottom: '0.5rem' }}>
                Change Password (Optional)
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Leave empty if you only want to update the email address.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label" htmlFor="account-new-password">
                    New Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="account-new-password"
                      type={showNewPassword ? 'text' : 'password'}
                      className="admin-input"
                      style={{ paddingRight: '2.5rem' }}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                      }}
                    >
                      {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="admin-field-group" style={{ margin: 0 }}>
                  <label className="admin-label" htmlFor="account-confirm-password">
                    Confirm New Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="account-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      className="admin-input"
                      style={{ paddingRight: '2.5rem' }}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                      }}
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary btn-lg">
              <Save size={18} />
              Save Account Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
