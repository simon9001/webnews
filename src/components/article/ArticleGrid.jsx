import React from 'react';
import ArticleCard from './ArticleCard';

const ArticleGrid = ({ articles, columns = 3 }) => {
  if (!articles || articles.length === 0) {
    return <p className="body-text text-muted">No articles found.</p>;
  }

  return (
    <div className={`article-grid grid-cols-${columns}`}>
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}

      <style>{`
        .article-grid {
          display: grid;
          gap: 1.5rem;
          grid-template-columns: 1fr;
        }

        @media (min-width: 640px) {
          .grid-cols-2, .grid-cols-3, .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .grid-cols-3 {
            grid-template-columns: repeat(3, 1fr);
          }
          .grid-cols-4 {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default ArticleGrid;
