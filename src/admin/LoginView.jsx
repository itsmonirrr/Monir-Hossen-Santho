import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Eye, EyeOff, Lock, Mail, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';

export default function LoginView({ onBackToSite }) {
  const { auth, login } = useContent();
  const [email, setEmail] = useState(auth.email || 'itsmonirrr@gmail.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setIsLoading(true);

    try {
      const result = await login(email, password);
      setIsLoading(false);
      if (!result.success) {
        setError(result.error);
      }
    } catch (err) {
      setIsLoading(false);
      setError(err.message || 'Login failed.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0a0a0a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        position: 'relative',
      }}
    >
      {/* Subtle Background Glow */}
      <div
        className="ambient-glow"
        style={{
          width: '500px',
          height: '500px',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />

      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '460px',
          padding: '2.5rem',
          position: 'relative',
          zIndex: 1,
          border: '1px solid rgba(255, 212, 0, 0.25)',
          background: '#121212',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(255, 212, 0, 0.15)',
        }}
      >
        {/* Back to Public Site Button */}
        <button
          onClick={onBackToSite}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: '2rem',
            transition: 'color var(--transition-fast)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-yellow)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>

        {/* Brand Logo & Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'var(--accent-yellow)',
              color: '#0A0A0A',
              fontWeight: 800,
              fontSize: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto',
              boxShadow: '0 0 25px rgba(255, 212, 0, 0.4)',
              fontFamily: 'var(--font-heading)',
            }}
          >
            M
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.35rem', color: '#f5f5f5' }}>
            Admin Portal
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Sign in to manage Monir Hossen Santho's portfolio
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              color: '#fca5a5',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              fontSize: '0.88rem',
              marginBottom: '1.5rem',
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div className="admin-field-group">
            <label className="admin-label" htmlFor="admin-email">
              Admin Email
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="admin-email"
                type="email"
                className="admin-input"
                style={{ paddingLeft: '2.75rem' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="itsmonirrr@gmail.com"
                required
              />
              <Mail
                size={18}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
            </div>
          </div>

          <div className="admin-field-group">
            <label className="admin-label" htmlFor="admin-password">
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="admin-input"
                style={{ paddingLeft: '2.75rem', paddingRight: '2.75rem' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
              <Lock
                size={18}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.95rem', marginTop: '0.5rem', fontSize: '1rem' }}
          >
            {isLoading ? 'Signing In...' : 'Log In to Dashboard'}
          </button>
        </form>

        {/* Demo Credentials Hint */}
        <div
          style={{
            marginTop: '2rem',
            padding: '1rem',
            background: 'rgba(255, 212, 0, 0.05)',
            border: '1px dashed var(--accent-yellow-border)',
            borderRadius: '10px',
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontWeight: 700, color: 'var(--accent-yellow)', marginBottom: '4px' }}>
            Default Mock Credentials:
          </div>
          <div>Email: <strong style={{ color: '#fff' }}>itsmonirrr@gmail.com</strong></div>
          <div>Password: <strong style={{ color: '#fff' }}>password123</strong></div>
        </div>

      </div>
    </div>
  );
}
