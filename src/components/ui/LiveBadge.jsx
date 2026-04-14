import React from 'react';

const LiveBadge = () => {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      backgroundColor: 'var(--brand)',
      color: '#FFFFFF',
      fontSize: '0.75rem',
      fontWeight: '700',
      padding: '0.2rem 0.5rem',
      borderRadius: '2px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      fontFamily: 'var(--font-mono)'
    }}>
      <span style={{
        display: 'inline-block',
        width: '6px',
        height: '6px',
        backgroundColor: '#FFFFFF',
        borderRadius: '50%',
        marginRight: '6px',
        animation: 'pulse 1.5s infinite'
      }}></span>
      LIVE
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.3; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default LiveBadge;
