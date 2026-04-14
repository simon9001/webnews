import React from 'react';
import { NavLink } from 'react-router-dom';
import { useUiStore } from '../../store/uiStore';

const CATEGORIES = [
  'business',
  'politics',
  'trending',
  'sports',
  'entertainment',
  'technology',
  'health'
];

const CategoryNav = () => {
  const { sidebarOpen, setSidebarOpen } = useUiStore();

  return (
    <nav className={`category-nav ${sidebarOpen ? 'open' : ''}`}>
      <ul className="nav-list">
        {CATEGORIES.map(category => (
          <li key={category} className="nav-item">
            <NavLink 
              to={`/category/${category}`}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {category}
            </NavLink>
          </li>
        ))}
      </ul>
      <style>{`
        .category-nav {
          background-color: var(--surface);
          border-bottom: 2px solid var(--border);
          padding: 0 1rem;
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 2rem;
          overflow-x: auto;
          white-space: nowrap;
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
          max-width: 1280px;
          margin: 0 auto;
        }

        .nav-list::-webkit-scrollbar {
          display: none;
        }

        .nav-item {
          display: block;
        }

        .nav-link {
          display: inline-block;
          padding: 1rem 0;
          font-family: var(--font-ui);
          font-size: 0.875rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #AAAAAA;
          position: relative;
          transition: color 0.2s ease;
        }

        .nav-link:hover {
          color: #FFFFFF;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; /* cover the border-bottom of the nav */
          left: 0;
          width: 100%;
          height: 2px;
          background-color: #C8102E;
          transform: scaleX(0);
          transition: transform 0.2s ease;
          transform-origin: center;
        }

        .nav-link.active {
          color: #C8102E;
        }

        .nav-link.active::after {
          transform: scaleX(1);
        }

        /* Mobile Sidebar version */
        @media (max-width: 768px) {
          .category-nav {
            position: fixed;
            top: 60px; /* Below compact header */
            left: 0;
            width: 250px;
            height: calc(100vh - 60px);
            background-color: var(--surface);
            box-shadow: 4px 0 12px var(--shadow);
            z-index: 40;
            transform: translateX(-100%);
            transition: transform 0.3s ease;
            padding: 2rem 1rem;
            border-bottom: none;
          }

          .category-nav.open {
            transform: translateX(0);
          }

          .nav-list {
            flex-direction: column;
            align-items: flex-start;
          }

          .nav-link {
            font-size: 1.1rem;
            padding: 0.5rem 0;
          }
        }
      `}</style>
    </nav>
  );
};

export default CategoryNav;
