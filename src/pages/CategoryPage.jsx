import React from 'react';
import { useParams } from 'react-router-dom';
import { useArticleStore } from '../store/articleStore';
import SectionHeader from '../components/ui/SectionHeader';
import ArticleGrid from '../components/article/ArticleGrid';

const CategoryPage = () => {
  const { slug } = useParams();
  const { getByCategory } = useArticleStore();
  
  const articles = getByCategory(slug || '');

  return (
    <div className="category-page container">
      <div className="category-header-area">
        <SectionHeader 
          title={slug ? slug.toUpperCase() : 'CATEGORY'} 
          category={slug} 
        />
      </div>

      {articles.length > 0 ? (
        <ArticleGrid articles={articles} columns={3} />
      ) : (
        <div style={{ padding: '4rem 0', textAlign: 'center', color: 'var(--muted)' }}>
          <p>No articles found for this category yet.</p>
        </div>
      )}

      <style>{`
        .category-page {
          padding-top: 2rem;
          padding-bottom: 4rem;
        }

        .category-header-area {
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid var(--border);
        }
      `}</style>
    </div>
  );
};

export default CategoryPage;
