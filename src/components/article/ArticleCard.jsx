import React from 'react';
import { Link } from 'react-router-dom';
import CategoryPill from '../ui/CategoryPill';
import { formatDistanceToNow } from 'date-fns';

const ArticleCard = ({ article, layout = 'grid', showSummary = true }) => {
  if (!article) return null;

  return (
    <article className={`article-card layout-${layout} card-lift`}>
      <Link to={`/article/${article.id}`} className="card-link">
        <div className="card-image-wrapper">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="card-image"
            loading="lazy"
            width="800"
            height="450"
          />
          <div className="card-category-overlay">
            <CategoryPill category={article.category} />
          </div>
        </div>
        
        <div className="card-content">
          <h3 className="card-title heading-md">{article.title}</h3>
          
          {showSummary && (
            <p className="card-summary body-text-sm text-muted">
              {article.summary}
            </p>
          )}
          
          <div className="card-meta caption">
            <span className="meta-author">{article.author}</span>
            <span className="meta-dot">&bull;</span>
            <span className="meta-time">
              {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
            </span>
            <span className="meta-dot">&bull;</span>
            <span className="meta-readtime">{article.readTimeMinutes} min read</span>
          </div>
        </div>
      </Link>

      <style>{`
        .article-card {
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: 4px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
        }

        .article-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .card-link {
          display: flex;
          flex-direction: inherit;
          height: 100%;
          color: inherit;
        }

        .card-image-wrapper {
          position: relative;
          aspect-ratio: 16/9;
          overflow: hidden;
          background-color: var(--border);
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .article-card:hover .card-image {
          transform: scale(1.05);
        }

        .card-category-overlay {
          position: absolute;
          bottom: 12px;
          left: 12px;
          z-index: 10;
        }

        .card-content {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-title {
          margin-bottom: 0.5rem;
          line-height: var(--lh-heading);
        }

        .card-summary {
          margin-bottom: 1rem;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: auto;
          flex-wrap: wrap;
        }

        .meta-dot {
          color: var(--muted);
          font-size: 0.8rem;
        }

        /* Layout variants */
        .layout-list {
          flex-direction: row;
          align-items: center;
          border: none;
          border-bottom: 1px solid var(--border);
          border-radius: 0;
          background: transparent;
        }
        
        .layout-list.card-lift:hover {
          transform: none;
          box-shadow: none;
        }

        .layout-list .card-image-wrapper {
          width: 30%;
          min-width: 120px;
          aspect-ratio: 16/9;
          border-radius: 4px;
          margin-right: 1rem;
        }

        .layout-list .card-content {
          padding: 0.5rem 0;
          width: 70%;
        }
        
        .layout-list .card-title {
          font-size: 1.1rem;
        }

        /* Responsive list adjustment */
        @media (max-width: 640px) {
          .layout-list {
            flex-direction: column;
            align-items: flex-start;
          }
          .layout-list .card-image-wrapper {
            width: 100%;
            margin-right: 0;
            margin-bottom: 1rem;
          }
          .layout-list .card-content {
            width: 100%;
          }
        }
      `}</style>
    </article>
  );
};

export default ArticleCard;
