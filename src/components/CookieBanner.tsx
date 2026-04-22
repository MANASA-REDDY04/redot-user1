'use client';
import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !visible) return null;

  return (
    <div
      id="cookie-banner"
      style={{
        position: 'fixed',
        bottom: 80,
        left: 24,
        right: 24,
        maxWidth: 500,
        background: '#1A1A1A',
        border: '1px solid rgba(215,43,43,0.2)',
        borderRadius: 10,
        padding: '16px 20px',
        zIndex: 95,
        fontSize: 13,
        color: '#888',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
      }}
    >
      <p style={{ margin: 0, flex: 1, minWidth: 200 }}>
        We use cookies to improve your experience. <a href="#" style={{ color: '#D72B2B', textDecoration: 'none' }}>Learn more</a>
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={() => setVisible(false)}
          style={{ padding: '8px 16px', background: '#D72B2B', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em' }}
        >
          Accept
        </button>
        <button
          onClick={() => setVisible(false)}
          style={{ padding: '8px 16px', background: 'transparent', color: '#888', border: '1px solid #333', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}
        >
          Decline
        </button>
      </div>
    </div>
  );
}
