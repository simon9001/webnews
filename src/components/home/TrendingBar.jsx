import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';

const TrendingBar = ({ articles }) => {
  if (!articles || articles.length === 0) return null;

  return (
    <section className="trending-bar-container">
      <SectionHeader title="Trending Now" category="trending" />
      
      <div className="trending-list">
        {articles.slice(0, 5).map((article, index) => (
          <Link key={article.id} to={`/article/${article.id}`} className="trending-item">
            <span className="trending-number">{index + 1}</span>
            <div className="trending-content">
              <h3 className="trending-title">{article.title}</h3>
              <span className="trending-meta">{article.readTimeMinutes} min read</span>
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        .trending-bar-container {
          background-color: var(--surface);
          border: 1px solid var(--border);
          padding: 1.5rem;
          border-radius: 4px;
        }

        .trending-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .trending-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          text-decoration: none;
          color: inherit;
          transition: transform 0.2s ease;
        }

        .trending-item:hover {
          transform: translateX(5px);
        }

        .trending-number {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--cat-trending);
          line-height: 0.8;
          opacity: 0.8;
        }

        .trending-content {
          display: flex;
          flex-direction: column;
        }

        .trending-title {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 700;
          line-height: var(--lh-tight);
          margin-bottom: 0.25rem;
          transition: color 0.2s ease;
        }

        .trending-item:hover .trending-title {
          color: var(--brand);
        }

        .trending-meta {
          font-family: var(--font-body);
          font-size: 0.8rem;
          color: var(--muted);
        }
      `}</style>
    </section>
  );
};

export default TrendingBar;
