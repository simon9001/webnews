import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';
import DarkModeToggle from '../ui/DarkModeToggle';
import CategoryNav from './CategoryNav';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { sidebarOpen, toggleSidebar } = useUiStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-top">
        <div className="container header-container">
          {/* Mobile Hamburger */}
          <button className="mobile-menu-btn" onClick={toggleSidebar}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="logo-link">
            <h1 className="logo-text">PULSE</h1>
          </Link>

          {/* Right Actions */}
          <div className="header-actions">
            <Link to="/search" className="action-btn">
              <Search size={20} />
            </Link>
            <DarkModeToggle />
          </div>
        </div>
      </div>
      
      <div className="header-bottom">
        <CategoryNav />
      </div>

      <style>{`
        .header-wrapper {
          position: sticky;
          top: 0;
          z-index: 40;
          background-color: var(--surface);
          border-bottom: 1px solid var(--border);
          transition: all 0.3s ease;
        }

        .header-top {
          background-color: #0c0c0c;
          color: #ffffff;
          padding: 1.5rem 0;
          transition: padding 0.3s ease;
        }

        .header-wrapper.scrolled .header-top {
          padding: 0.75rem 0;
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 900;
          color: #ffffff;
          letter-spacing: -0.05em;
          margin: 0;
          transition: font-size 0.3s ease;
        }

        .header-wrapper.scrolled .logo-text {
          font-size: 1.75rem;
        }

        .mobile-menu-btn {
          display: none;
          color: #ffffff;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .action-btn {
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.8;
          transition: opacity 0.2s ease;
        }
        
        .action-btn:hover {
          opacity: 1;
        }

        /* Override dark mode toggle color in header since header is dark */
        .header-actions button {
          color: #ffffff !important;
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex;
          }
          
          .header-bottom {
            display: none; /* Handled inside CategoryNav for mobile */
          }
          
          .header-top {
            padding: 1rem 0;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
