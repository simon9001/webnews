import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useArticleStore } from '../store/articleStore';
import ArticleDetail from '../components/article/ArticleDetail';

const ArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getById, getByCategory, articles } = useArticleStore();

  const article = getById(id);

  // Scroll to top when article changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Article not found</h2>
        <button onClick={() => navigate('/')} className="btn-primary" style={{ marginTop: '1rem' }}>
          Return Home
        </button>
      </div>
    );
  }

  const related = getByCategory(article.category)
    .filter(a => a.id !== article.id)
    .slice(0, 4);
    
  const trending = articles.slice(0, 5); // Just taking first 5 for now as dummy trending

  return (
    <ArticleDetail 
      article={article} 
      relatedArticles={related}
      trendingArticles={trending}
    />
  );
};

export default ArticlePage;
