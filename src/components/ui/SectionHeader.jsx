import React from 'react';

const SectionHeader = ({ title, category }) => {
  const safeCategory = category ? category.toLowerCase().trim() : 'brand';
  
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1.5rem',
      paddingLeft: '1rem',
      borderLeft: `6px solid var(--cat-${safeCategory}, var(--brand))`
    }}>
      <h2 style={{
        fontFamily: 'var(--font-mono)',
        textTransform: 'uppercase',
        fontSize: '1.25rem',
        fontWeight: '700',
        color: 'var(--text)',
        letterSpacing: '0.05em',
        margin: 0
      }}>
        {title}
      </h2>
    </div>
  );
};

export default SectionHeader;
