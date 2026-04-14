import React, { useState, useEffect } from 'react';
import { useUiStore } from '../store/uiStore';
import { useReadingProgressStore } from '../store/readingProgressStore';
import { useArticleStore } from '../store/articleStore';
import AdminLogin from '../admin/AdminLogin';
import AdminStats from '../admin/AdminStats';
import ArticleList from '../admin/ArticleList';
import ArticleForm from '../admin/ArticleForm';
import TaarifalLogo from '../components/ui/TaarifalLogo';
import { LayoutDashboard, FileText, PlusCircle, Settings, LogOut } from 'lucide-react';

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // overview, articles, add, settings
  const [editingArticle, setEditingArticle] = useState(null);
  
  const { darkMode, setDarkMode, breakingNewsTicker, setBreakingNewsTicker } = useUiStore();
  const { clearHistory } = useReadingProgressStore();
  const { resetDatabase } = useArticleStore();

  useEffect(() => {
    const auth = localStorage.getItem('taarifa_admin_authed');
    if (auth === 'true') setIsAuthenticated(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('taarifa_admin_authed');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    if (editingArticle) {
      return (
        <ArticleForm 
          articleToEdit={editingArticle} 
          onCancel={() => setEditingArticle(null)}
          onSave={() => {
            setEditingArticle(null);
            setActiveTab('articles');
          }}
        />
      );
    }

    switch (activeTab) {
      case 'overview':
        return <AdminStats />;
      case 'articles':
        return <ArticleList onEdit={(article) => setEditingArticle(article)} />;
      case 'add':
        return (
          <ArticleForm 
            articleToEdit={null}
            onCancel={() => setActiveTab('overview')}
            onSave={() => setActiveTab('articles')}
          />
        );
      case 'settings':
        return (
          <div className="settings-panel">
            <h2>System Settings</h2>
            
            <div className="setting-group margin-top">
              <label>Breaking News Ticker Text</label>
              <textarea 
                rows="3"
                value={breakingNewsTicker || ''}
                onChange={(e) => setBreakingNewsTicker(e.target.value)}
                placeholder="Leave blank to disable ticker"
              />
              <p className="caption">This will scroll continuously at the very top of the site.</p>
            </div>

            <div className="setting-group checkbox-group margin-top">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={darkMode} 
                  onChange={(e) => setDarkMode(e.target.checked)}
                />
                Force Dark Mode Default
              </label>
            </div>

            <div className="danger-zone margin-top">
              <h3>Danger Zone</h3>
              
              <div className="danger-actions">
                <button 
                  className="btn-danger" 
                  onClick={() => {
                    if (window.confirm("Clear all reading progress cache?")) clearHistory();
                  }}
                >
                  Clear Reading Progress Data
                </button>
                
                <button 
                  className="btn-danger" 
                  onClick={() => {
                    if (window.confirm("This will erase all edits and revert to the seed data. Are you absolutely sure?")) {
                      resetDatabase();
                    }
                  }}
                >
                  Reset articles to original JSON
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <TaarifalLogo variant="dark" size="sm" showTagline />
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={`nav-btn ${activeTab === 'overview' && !editingArticle ? 'active' : ''}`}
            onClick={() => { setActiveTab('overview'); setEditingArticle(null); }}
          >
            <LayoutDashboard size={20} /> Overview
          </button>
          
          <button 
            className={`nav-btn ${activeTab === 'articles' && !editingArticle ? 'active' : ''}`}
            onClick={() => { setActiveTab('articles'); setEditingArticle(null); }}
          >
            <FileText size={20} /> Articles
          </button>
          
          <button 
            className={`nav-btn ${activeTab === 'add' || editingArticle ? 'active' : ''}`}
            onClick={() => { setActiveTab('add'); setEditingArticle(null); }}
          >
            <PlusCircle size={20} /> {editingArticle ? 'Edit Article' : 'Add Article'}
          </button>
          
          <button 
            className={`nav-btn ${activeTab === 'settings' && !editingArticle ? 'active' : ''}`}
            onClick={() => { setActiveTab('settings'); setEditingArticle(null); }}
          >
            <Settings size={20} /> Settings
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-btn logout" onClick={handleLogout}>
            <LogOut size={20} /> Exit Newsroom
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-content">
          {renderContent()}
        </div>
      </main>

      <style>{`
        /* Avoid header rendering if accessed via standalone layout, but we are inside App router */
        /* To make app header hide for admin, we'll do it in App.jsx layout if possible, or just build standard layout */
        
        .admin-dashboard {
          display: flex;
          min-height: calc(100vh - 120px);
          background-color: var(--bg);
          font-family: var(--font-body);
        }

        .admin-sidebar {
          width: 260px;
          background-color: var(--surface);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
        }

        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border);
        }
        
        .sidebar-header h2 {
          font-family: var(--font-heading);
          font-weight: 900;
        }

        .sidebar-nav {
          padding: 1rem 0;
          flex: 1;
        }

        .nav-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background: transparent;
          border: none;
          color: var(--text);
          font-family: var(--font-mono);
          text-align: left;
          font-size: 0.9rem;
          opacity: 0.7;
          transition: all 0.2s ease;
        }

        .nav-btn:hover {
          background-color: var(--border);
          opacity: 1;
        }

        .nav-btn.active {
          opacity: 1;
          background-color: rgba(200, 16, 46, 0.08);
          color: var(--brand);
          border-left: 3px solid var(--brand);
        }

        .sidebar-footer {
          padding: 1rem 0;
          border-top: 1px solid var(--border);
        }
        
        .nav-btn.logout:hover {
          color: var(--brand);
        }

        .admin-main {
          flex: 1;
          padding: 2rem;
          overflow-y: auto;
        }

        .admin-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Settings Panel */
        .settings-panel {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 2rem;
          border-radius: 8px;
        }

        .setting-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .margin-top {
          margin-top: 2rem;
        }

        .setting-group textarea {
          width: 100%;
          padding: 1rem;
          border: 1px solid var(--border);
          border-radius: 4px;
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          resize: vertical;
        }

        .danger-zone {
          border-top: 1px solid var(--border);
          padding-top: 2rem;
        }

        .danger-zone h3 {
          color: var(--brand);
          margin-bottom: 1rem;
        }

        .danger-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn-danger {
          background: transparent;
          color: var(--brand);
          border: 1px solid var(--brand);
          padding: 0.75rem 1.5rem;
          border-radius: 4px;
          font-weight: bold;
        }

        .btn-danger:hover {
          background: var(--brand);
          color: white;
        }

        @media (max-width: 768px) {
          .admin-dashboard {
            flex-direction: column;
          }
          .admin-sidebar {
            width: 100%;
            height: auto;
            border-right: none;
            border-bottom: 1px solid var(--border);
          }
          .sidebar-nav {
            display: flex;
            overflow-x: auto;
            padding: 0;
          }
          .nav-btn {
            white-space: nowrap;
            justify-content: center;
          }
          .sidebar-footer {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminPage;
