import React from 'react';
import { Link } from 'react-router-dom';

const SectionHeader = ({ title, category, href }) => {
  const safeCategory = category ? category.toLowerCase().trim() : 'brand';
  
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
      <div style={{ width: '8px', height: '32px', backgroundColor: `var(--cat-${safeCategory}, var(--brand))` }}></div>
      <h2 className="heading-xl" style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>{title}</h2>
      <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border)' }}></div>
      {href && <Link to={href} className="caption" style={{ fontWeight: 600, color: 'var(--brand)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>SEE ALL &rarr;</Link>}
    </div>
  );
};

export default SectionHeader;
