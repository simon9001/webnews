import React from 'react';
import { useArticleStore } from '../store/articleStore';
import { formatDistanceToNow } from 'date-fns';

const AdminStats = () => {
  const { articles } = useArticleStore();

  const total = articles.length;
  const breaking = articles.filter(a => a.isBreaking).length;
  
  // Find last updated
  const allDates = articles.map(a => new Date(a.updatedAt || a.publishedAt).getTime());
  const lastUpdated = new Date(Math.max(...allDates));

  // Count by category
  const categoryCounts = articles.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="admin-stats-wrapper">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Articles</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Breaking News</div>
          <div className="stat-value text-brand">{breaking}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Last Updated</div>
          <div className="stat-value small">
            {total > 0 ? formatDistanceToNow(lastUpdated, { addSuffix: true }) : 'Never'}
          </div>
        </div>
      </div>

      <div className="chart-card">
        <h3>Articles by Category</h3>
        <div className="bar-chart">
          {Object.entries(categoryCounts).map(([cat, count]) => (
            <div key={cat} className="bar-row">
              <div className="bar-label">{cat}</div>
              <div className="bar-track">
                <div 
                  className="bar-fill"
                  style={{ 
                    width: `${(count / total) * 100}%`,
                    backgroundColor: `var(--cat-${cat.toLowerCase()})`
                  }}
                ></div>
              </div>
              <div className="bar-count">{count}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .admin-stats-wrapper {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 1.5rem;
          text-align: center;
        }

        .stat-label {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 0.5rem;
        }

        .stat-value {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 900;
          line-height: 1;
        }

        .stat-value.small {
          font-size: 1.5rem;
          margin-top: 1rem;
        }

        .chart-card {
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 1.5rem;
        }

        .chart-card h3 {
          font-family: var(--font-mono);
          text-transform: uppercase;
          font-size: 1rem;
          margin-bottom: 1.5rem;
        }

        .bar-chart {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .bar-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .bar-label {
          width: 100px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          text-transform: uppercase;
          text-align: right;
        }

        .bar-track {
          flex: 1;
          height: 24px;
          background-color: var(--border);
          border-radius: 4px;
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          transition: width 0.5s ease;
        }

        .bar-count {
          width: 30px;
          font-family: var(--font-mono);
          font-size: 0.875rem;
          font-weight: 700;
        }
      `}</style>
    </div>
  );
};

export default AdminStats;
