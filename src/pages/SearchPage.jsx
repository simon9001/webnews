import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useArticleStore } from '../store/articleStore';
import SearchBar from '../components/search/SearchBar';
import ArticleGrid from '../components/article/ArticleGrid';
import SectionHeader from '../components/ui/SectionHeader';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { search } = useArticleStore();

  const results = useMemo(() => {
    return search(query);
  }, [query, search]);

  const handleSearch = (newQuery) => {
    setSearchParams({ q: newQuery });
  };

  return (
    <div className="search-page container">
      <div className="search-header">
        <SearchBar initialQuery={query} onSearch={handleSearch} />
      </div>

      <div className="search-results">
        <SectionHeader 
          title={query ? `Search Results for "${query}"` : 'All News'} 
          category="brand"
        />
        
        <p className="results-count caption" style={{ marginBottom: '2rem' }}>
          Found {results.length} articles
        </p>

        {results.length > 0 ? (
          <ArticleGrid articles={results} columns={3} />
        ) : (
          <div className="empty-results">
            <p>No matches found for your search.</p>
            <p className="caption">Try checking your spelling or using more general terms.</p>
          </div>
        )}
      </div>

      <style>{`
        .search-page {
          padding-top: 3rem;
          padding-bottom: 5rem;
        }

        .search-header {
          margin-bottom: 4rem;
        }

        .empty-results {
          text-align: center;
          padding: 4rem 1rem;
          background-color: var(--surface);
          border: 1px dashed var(--border);
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default SearchPage;
