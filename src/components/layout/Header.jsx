import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';
import DarkModeToggle from '../ui/DarkModeToggle';
import CategoryNav from './CategoryNav';
import TaarifalLogo from '../ui/TaarifalLogo';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { sidebarOpen, toggleSidebar } = useUiStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header-wrapper ${isScrolled ? 'header--compact' : ''}`}>
      <div className="header-top">
        <div className="container header-container">
          {/* Mobile Hamburger */}
          <button className="mobile-menu-btn" onClick={toggleSidebar}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="logo-link">
            <TaarifalLogo variant="dark" size="md" />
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
          background-color: #0D0D0D;
          color: #ffffff;
          padding: 16px 0;
          transition: padding 0.3s ease;
        }

        .header-wrapper.header--compact .header-top {
          padding: 10px 0;
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-link {
          display: inline-flex;
          align-items: center;
          transition: transform 0.2s ease;
          transform-origin: left center;
        }

        .header-wrapper.header--compact .logo-link {
          transform: scale(0.85);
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
