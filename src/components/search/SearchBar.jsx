import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ initialQuery = '', onSearch }) => {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      if (onSearch) {
        onSearch(query.trim());
      } else {
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for breaking news, topics, or authors..."
          className="search-input"
        />
        <button type="submit" className="search-btn btn-primary">
          Search
        </button>
      </div>

      <style>{`
        .search-form {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
        }

        .search-input-wrapper {
          display: flex;
          align-items: center;
          background-color: var(--surface);
          border: 2px solid var(--border);
          border-radius: 8px;
          padding: 0.5rem;
          transition: border-color 0.2s ease;
        }

        .search-input-wrapper:focus-within {
          border-color: var(--brand);
        }

        .search-icon {
          color: var(--muted);
          margin-left: 0.5rem;
          margin-right: 0.5rem;
        }

        .search-input {
          flex: 1;
          font-size: 1.1rem;
          padding: 0.5rem;
          color: var(--text);
        }

        .search-input::placeholder {
          color: var(--muted);
        }

        .search-btn {
          border-radius: 4px;
        }
      `}</style>
    </form>
  );
};

export default SearchBar;
