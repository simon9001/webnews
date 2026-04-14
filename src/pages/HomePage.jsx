import React, { useMemo } from 'react';
import { useArticleStore } from '../store/articleStore';
import HeroSection from '../components/home/HeroSection';
import TrendingBar from '../components/home/TrendingBar';
import CategoryPreview from '../components/home/CategoryPreview';

const HomePage = () => {
  const { articles, getFeatured } = useArticleStore();

  const featured = getFeatured();
  const mainHero = featured.length > 0 ? featured[0] : articles[0];
  
  // Exclude main hero from sidebar
  const sidebarArticles = useMemo(() => {
    return articles.filter(a => a.id !== mainHero?.id).slice(0, 4);
  }, [articles, mainHero]);

  // Just pick some categories to preview
  const categoriesToShow = ['politics', 'business', 'technology'];

  return (
    <div className="home-page">
      <div className="container">
        <HeroSection 
          featuredArticle={mainHero} 
          secondaryArticles={sidebarArticles} 
        />
        
        <div className="home-layout-grid">
          <main className="home-main-col">
            {categoriesToShow.map(cat => (
              <CategoryPreview 
                key={cat}
                category={cat}
                title={cat.charAt(0).toUpperCase() + cat.slice(1)}
                articles={articles.filter(a => a.category === cat)}
              />
            ))}
          </main>
          
          <aside className="home-sidebar-col">
            <TrendingBar articles={articles.slice(0, 6)} />
          </aside>
        </div>
      </div>

      <style>{`
        .home-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        @media (min-width: 1024px) {
          .home-layout-grid {
            grid-template-columns: 7fr 3fr;
          }
        }
        
        .home-sidebar-col {
          position: sticky;
          top: 8rem;
          align-self: start;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
