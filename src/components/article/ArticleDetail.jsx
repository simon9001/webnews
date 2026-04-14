import React, { useEffect, useState, useRef } from 'react';
import { format } from 'date-fns';
import { useReadingProgressStore } from '../../store/readingProgressStore';
import CategoryPill from '../ui/CategoryPill';
import ArticleCard from './ArticleCard';
import ReadingProgress from './ReadingProgress';
import ResumeToast from './ResumeToast';

const ArticleDetail = ({ article, relatedArticles = [], trendingArticles = [] }) => {
  const { getProgress, updateProgress } = useReadingProgressStore();
  const [showToast, setShowToast] = useState(false);
  const [savedPercent, setSavedPercent] = useState(0);
  const articleRef = useRef(null);
  
  useEffect(() => {
    // Check for saved progress on mount
    if (article) {
      const prevProgress = getProgress(article.id);
      if (prevProgress > 5 && prevProgress < 95) {
        setSavedPercent(prevProgress);
        setShowToast(true);
      }
    }
  }, [article, getProgress]);

  useEffect(() => {
    if (!article) return;
    
    let throttleTimer;
    
    const trackProgress = () => {
      // Throttle updates to every 2 seconds roughly during scroll
      if (throttleTimer) return;
      
      throttleTimer = setTimeout(() => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.scrollY;
        const maxScroll = documentHeight - windowHeight;
        const percent = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
        
        updateProgress(article.id, Math.min(100, Math.max(0, percent)), article.title, article.imageUrl);
        throttleTimer = null;
      }, 2000);
    };

    window.addEventListener('scroll', trackProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', trackProgress);
      if (throttleTimer) clearTimeout(throttleTimer);
    };
  }, [article, updateProgress]);

  const handleResume = () => {
    const documentHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const maxScroll = documentHeight - windowHeight;
    const scrollToY = (savedPercent / 100) * maxScroll;
    
    window.scrollTo({ top: scrollToY, behavior: 'smooth' });
    setShowToast(false);
  };

  if (!article) return null;

  return (
    <div className="article-detail-wrapper" ref={articleRef}>
      <ReadingProgress articleId={article.id} />
      
      {showToast && (
        <ResumeToast 
          percent={savedPercent} 
          onResume={handleResume} 
          onDismiss={() => setShowToast(false)} 
        />
      )}

      {/* Hero Header */}
      <div className="article-hero">
        <img src={article.imageUrl} alt={article.imageCaption} className="article-hero-bg" />
        <div className="article-hero-overlay"></div>
        <div className="container article-hero-content">
          <div className="article-category-badge">
            <CategoryPill category={article.category} />
          </div>
          <h1 className="heading-xl article-main-title">{article.title}</h1>
        </div>
      </div>

      {/* Body & Sidebar Layout */}
      <div className="container">
        <div className="article-grid-layout">
          
          <main className="article-main-body">
            {/* Meta info */}
            <div className="article-meta-header">
              <div className="author-info">By <strong>{article.author}</strong></div>
              <div className="publish-date">
                Published {format(new Date(article.publishedAt), 'MMMM d, yyyy, h:mm a')}
              </div>
            </div>

            <div 
              className="article-html-content"
              dangerouslySetInnerHTML={{ __html: article.body }}
            />
          </main>

          <aside className="article-sidebar">
            <div className="sidebar-widget">
              <h3 className="widget-title">About the Author</h3>
              <div className="author-card">
                <div className="author-avatar">{article.author.charAt(0)}</div>
                <div className="author-details">
                  <strong>{article.author}</strong>
                  <p className="caption">Staff Writer for TAARIFA Covering {article.category}</p>
                </div>
              </div>
            </div>

            {article.tags && article.tags.length > 0 && (
              <div className="sidebar-widget">
                <h3 className="widget-title">Tags</h3>
                <div className="tags-list">
                  {article.tags.map(tag => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {relatedArticles.length > 0 && (
              <div className="sidebar-widget">
                <h3 className="widget-title">Related Stories</h3>
                <div className="related-list">
                  {relatedArticles.map(rel => (
                    <div key={rel.id} style={{marginBottom: '1rem'}}>
                      <ArticleCard article={rel} layout="list" showSummary={false} />
                    </div>
                  ))}
                </div>
              </div>
            )}

          </aside>
        </div>
      </div>

      <style>{`
        .article-detail-wrapper {
          position: relative;
        }

        /* Hero */
        .article-hero {
          position: relative;
          height: 60vh;
          min-height: 400px;
          display: flex;
          align-items: flex-end;
          margin-bottom: 2rem;
          background-color: #000;
        }

        .article-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.6;
        }

        .article-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 70%, transparent 100%);
        }

        .article-hero-content {
          position: relative;
          z-index: 10;
          padding-bottom: 3rem;
          color: #fff;
        }

        .article-category-badge {
          margin-bottom: 1.5rem;
        }

        .article-main-title {
          color: #fff;
          max-width: 900px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }

        /* Layout Grid */
        .article-grid-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }

        @media (min-width: 1024px) {
          .article-grid-layout {
            grid-template-columns: 7fr 3fr;
          }
        }

        /* Main Body */
        .article-meta-header {
          border-top: 2px solid var(--brand);
          border-bottom: 1px solid var(--border);
          padding: 1rem 0;
          margin-bottom: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        @media (min-width: 768px) {
          .article-meta-header {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .author-info {
          font-family: var(--font-mono);
          font-size: 0.875rem;
          text-transform: uppercase;
        }

        .publish-date {
          color: var(--muted);
          font-size: 0.875rem;
        }

        .article-html-content {
          font-family: var(--font-body);
          font-size: var(--text-lg);
          line-height: var(--lh-body);
          color: var(--text);
        }

        .article-html-content p {
          margin-bottom: 1.5rem;
        }

        .article-html-content h2 {
          font-family: var(--font-heading);
          font-size: var(--text-2xl);
          margin: 2.5rem 0 1rem;
        }

        /* Sidebar */
        .article-sidebar {
          position: sticky;
          top: 8rem;
          align-self: start;
        }

        .widget-title {
          font-family: var(--font-mono);
          text-transform: uppercase;
          font-size: 0.875rem;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border);
          padding-bottom: 0.5rem;
          margin-bottom: 1rem;
        }

        .sidebar-widget {
          margin-bottom: 3rem;
        }

        /* Author Card */
        .author-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--surface);
          padding: 1rem;
          border: 1px solid var(--border);
          border-radius: 4px;
        }

        .author-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--brand);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
        }

        /* Tags */
        .tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tag-pill {
          background-color: var(--border);
          color: var(--text);
          padding: 0.25rem 0.75rem;
          font-size: 0.75rem;
          border-radius: 9999px;
          font-family: var(--font-mono);
          text-transform: lowercase;
        }
      `}</style>
    </div>
  );
};

export default ArticleDetail;
