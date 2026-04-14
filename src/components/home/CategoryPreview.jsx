import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';
import ArticleGrid from '../article/ArticleGrid';

const CategoryPreview = ({ category, title, articles }) => {
  if (!articles || articles.length === 0) return null;

  const previewArticles = articles.slice(0, 4);

  return (
    <section className="category-preview">
      <SectionHeader title={title || category} category={category} />
      
      <ArticleGrid articles={previewArticles} columns={4} />
      
      <div className="preview-footer">
        <Link to={`/category/${category.toLowerCase()}`} className="see-all-link">
          See All {title || category} →
        </Link>
      </div>

      <style>{`
        .category-preview {
          margin-bottom: 3rem;
        }

        .preview-footer {
          margin-top: 1.5rem;
          text-align: right;
        }

        .see-all-link {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.875rem;
          text-transform: uppercase;
          color: var(--brand);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }

        .see-all-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </section>
  );
};

export default CategoryPreview;
