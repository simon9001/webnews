import React from 'react';
import { Link } from 'react-router-dom';

const CategoryPill = ({ category }) => {
  const safeCategory = category ? category.toLowerCase().trim() : 'trending';
  
  return (
    <Link 
      to={`/category/${safeCategory}`}
      className={`bg-${safeCategory}`}
      style={{
        display: 'inline-block',
        color: '#FFFFFF',
        textTransform: 'uppercase',
        fontSize: '0.75rem',
        fontWeight: '700',
        padding: '0.2rem 0.5rem',
        borderRadius: '2px',
        letterSpacing: '0.05em',
        fontFamily: 'var(--font-mono)'
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {category}
    </Link>
  );
};

export default CategoryPill;
