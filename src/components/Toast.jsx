import React from 'react';
import { useContent } from '../context/ContentContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toast } = useContent();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 size={18} color="#FFD400" />,
    error: <AlertCircle size={18} color="#ef4444" />,
    info: <Info size={18} color="#38bdf8" />
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        background: '#181818',
        border: '1px solid var(--accent-yellow-border)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7), 0 0 20px rgba(255, 212, 0, 0.2)',
        borderRadius: '12px',
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        color: '#f5f5f5',
        fontSize: '0.92rem',
        fontWeight: '500',
        animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      {icons[toast.type] || icons.success}
      <span>{toast.message}</span>
    </div>
  );
}
