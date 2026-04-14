import React from 'react';
import { Link } from 'react-router-dom';
import TaarifalLogo from '../ui/TaarifalLogo';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <TaarifalLogo variant="dark" size="lg" />
          </Link>
          <p className="footer-tagline">
            Uncompromising journalism. The taarifa of the world, delivered daily.
          </p>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h3>Sections</h3>
            <ul>
              <li><Link to="/category/business">Business</Link></li>
              <li><Link to="/category/politics">Politics</Link></li>
              <li><Link to="/category/technology">Technology</Link></li>
              <li><Link to="/category/trending">Trending</Link></li>
            </ul>
          </div>
          
          <div className="link-group">
            <h3>Company</h3>
            <ul>
              <li><Link to="#">About Us</Link></li>
              <li><Link to="#">Careers</Link></li>
              <li><Link to="/admin">Newsroom Admin</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          &copy; {new Date().getFullYear()} TAARIFA Media Group. All rights reserved.
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--mid);
          color: #f5f5f5;
          padding-top: 4rem;
          margin-top: 4rem;
        }

        .footer-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        @media (min-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr 2fr;
          }
        }

        .footer-logo {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 1rem;
          color: #ffffff;
        }

        .footer-tagline {
          color: #a0a0a0;
          font-size: 1.1rem;
          line-height: 1.5;
          max-width: 300px;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .link-group h3 {
          font-family: var(--font-mono);
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          margin-bottom: 1.5rem;
          color: #ffffff;
        }

        .link-group ul {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .link-group a {
          color: #a0a0a0;
          transition: color 0.2s ease;
        }

        .link-group a:hover {
          color: var(--brand);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.5rem 0;
          text-align: center;
          font-size: 0.875rem;
          color: #808080;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
