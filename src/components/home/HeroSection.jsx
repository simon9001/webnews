import React from 'react';
import { Link } from 'react-router-dom';
import CategoryPill from '../ui/CategoryPill';
import { formatDistanceToNow } from 'date-fns';

const HeroSection = ({ featuredArticle, secondaryArticles }) => {
  if (!featuredArticle) return null;

  return (
    <section className="hero-section">
      <div className="hero-grid">
        
        {/* Main Hero Article */}
        <div className="hero-main">
          <Link to={`/article/${featuredArticle.id}`} className="hero-card">
            <div className="hero-image-wrapper">
              <img 
                src={featuredArticle.imageUrl} 
                alt={featuredArticle.title} 
                className="hero-image"
                loading="eager"
              />
              <div className="card-category-overlay">
                <CategoryPill category={featuredArticle.category} />
              </div>
            </div>
            <div className="hero-content">
              <h1 className="hero-title heading-xl">{featuredArticle.title}</h1>
              <p className="hero-summary body-text text-muted">{featuredArticle.summary}</p>
              <div className="card-meta caption">
                <span>{featuredArticle.author}</span>
                <span className="meta-dot">&bull;</span>
                <span>{formatDistanceToNow(new Date(featuredArticle.publishedAt))} ago</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Secondary Articles Stack */}
        <div className="hero-sidebar">
          {secondaryArticles.slice(0, 4).map(article => (
            <Link key={article.id} to={`/article/${article.id}`} className="sidebar-card">
              <div className="sidebar-card-content">
                <div style={{ marginBottom: '0.25rem' }}>
                  <CategoryPill category={article.category} />
                </div>
                <h3 className="heading-md">{article.title}</h3>
                <div className="card-meta caption" style={{ marginTop: '0.5rem' }}>
                  <span>{formatDistanceToNow(new Date(article.publishedAt))} ago</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .hero-section {
          margin: 2rem 0 3rem;
        }

        .hero-grid {
          display: grid;
          gap: 2rem;
          grid-template-columns: 1fr;
        }

        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 2fr 1fr;
          }
        }

        /* Hero Main */
        .hero-main {
          display: flex;
          flex-direction: column;
        }

        .hero-card {
          display: block;
          color: inherit;
        }

        .hero-card:hover .hero-image {
          transform: scale(1.02);
        }

        .hero-image-wrapper {
          position: relative;
          aspect-ratio: 16/9;
          overflow: hidden;
          margin-bottom: 1.5rem;
          background-color: var(--border);
        }

        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .card-category-overlay {
          position: absolute;
          top: 1rem;
          left: 1rem;
          z-index: 10;
        }

        .hero-title {
          margin-bottom: 1rem;
        }

        .hero-summary {
          margin-bottom: 1rem;
        }

        .card-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .meta-dot {
          color: var(--muted);
          font-size: 0.8rem;
        }

        /* Hero Sidebar */
        .hero-sidebar {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .sidebar-card {
          display: flex;
          flex-direction: column;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border);
          color: inherit;
          transition: opacity 0.2s ease;
        }

        .sidebar-card:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .sidebar-card:hover {
          opacity: 0.8;
        }

        .sidebar-card-content h3 {
          transition: color 0.2s ease;
        }

        .sidebar-card:hover .sidebar-card-content h3 {
          color: var(--brand);
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
