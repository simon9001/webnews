import React from 'react';
import { Link } from 'react-router-dom';

const CategoryPill = ({ category }) => {
  const safeCategory = category ? category.toLowerCase().trim() : 'trending';
  
  return (
    <Link 
      to={`/category/${safeCategory}`}
      className={`cat-pill ${safeCategory}`}
      onClick={(e) => e.stopPropagation()}
    >
      {category}
    </Link>
  );
};

export default CategoryPill;
