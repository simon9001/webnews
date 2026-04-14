import React, { useState, useMemo } from 'react';
import { useArticleStore } from '../store/articleStore';
import { Edit, Trash2, Search as SearchIcon } from 'lucide-react';
import { format } from 'date-fns';

const ArticleList = ({ onEdit }) => {
  const { articles, deleteArticle, updateArticle } = useArticleStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  
  const filteredArticles = useMemo(() => {
    return articles.filter(art => {
      const matchSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCat = categoryFilter ? art.category === categoryFilter : true;
      return matchSearch && matchCat;
    });
  }, [articles, searchTerm, categoryFilter]);

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteArticle(id);
    }
  };

  const toggleBreaking = (id, currentStatus) => {
    updateArticle(id, { isBreaking: !currentStatus });
  };

  return (
    <div className="article-list-container">
      <div className="toolbar">
        <div className="search-box">
          <SearchIcon size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by title or author..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="category-filter"
        >
          <option value="">All Categories</option>
          <option value="business">Business</option>
          <option value="politics">Politics</option>
          <option value="trending">Trending</option>
          <option value="sports">Sports</option>
          <option value="entertainment">Entertainment</option>
          <option value="technology">Technology</option>
          <option value="health">Health</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Published</th>
              <th>Breaking?</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredArticles.length > 0 ? (
              filteredArticles.map(article => (
                <tr key={article.id}>
                  <td className="title-cell">
                    <strong>{article.title}</strong>
                  </td>
                  <td>
                    <span className={`cat-badge bg-${article.category.toLowerCase()}`}>
                      {article.category}
                    </span>
                  </td>
                  <td>{article.author}</td>
                  <td className="date-cell">
                    {format(new Date(article.publishedAt), 'MMM d, yyyy')}
                  </td>
                  <td>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={article.isBreaking} 
                        onChange={() => toggleBreaking(article.id, article.isBreaking)}
                      />
                      <span className="slider"></span>
                    </label>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => onEdit(article)} className="btn-icon edit" title="Edit">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => handleDelete(article.id, article.title)} className="btn-icon delete" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center empty-state">
                  No articles found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .article-list-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .toolbar {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          background: var(--surface);
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid var(--border);
        }

        .search-box {
          position: relative;
          flex: 1;
          min-width: 250px;
        }

        .search-icon {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--muted);
        }

        .search-box input {
          width: 100%;
          padding: 0.5rem 0.5rem 0.5rem 2.5rem;
          border: 1px solid var(--border);
          border-radius: 4px;
          background: var(--bg);
        }

        .category-filter {
          padding: 0.5rem;
          border: 1px solid var(--border);
          border-radius: 4px;
          background: var(--bg);
          font-family: var(--font-mono);
          color: var(--text);
        }

        .table-wrapper {
          overflow-x: auto;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th, .admin-table td {
          padding: 1rem;
          border-bottom: 1px solid var(--border);
        }

        .admin-table th {
          font-family: var(--font-mono);
          text-transform: uppercase;
          font-size: 0.8rem;
          color: var(--muted);
          background-color: var(--bg);
        }

        .title-cell {
          max-width: 300px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .cat-badge {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          padding: 0.2rem 0.5rem;
          border-radius: 2px;
          color: #fff;
          text-transform: uppercase;
        }

        .date-cell {
          white-space: nowrap;
          font-size: 0.9rem;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .btn-icon {
          padding: 0.5rem;
          border-radius: 4px;
          color: var(--text);
          background: var(--bg);
          border: 1px solid var(--border);
        }

        .btn-icon:hover {
          background: var(--border);
        }

        .btn-icon.delete:hover {
          color: #fff;
          background: var(--brand);
          border-color: var(--brand);
        }

        .text-center {
          text-align: center;
        }

        .empty-state {
          padding: 3rem;
          color: var(--muted);
        }

        /* Toggle switch */
        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 40px;
          height: 20px;
        }

        .toggle-switch input { 
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--border);
          transition: .4s;
          border-radius: 20px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 14px;
          width: 14px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .4s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: var(--brand);
        }

        input:checked + .slider:before {
          transform: translateX(20px);
        }
      `}</style>
    </div>
  );
};

export default ArticleList;
