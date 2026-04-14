import React from 'react';
import { useUiStore } from '../../store/uiStore';
import { Link } from 'react-router-dom';

const BreakingTicker = () => {
  const { breakingNewsTicker } = useUiStore();

  if (!breakingNewsTicker) return null;

  return (
    <div className="breaking-ticker-container">
      <div className="breaking-label">
        BREAKING
      </div>
      <div className="ticker-wrapper">
        <div className="ticker-content">
          <Link to="/" className="ticker-link">{breakingNewsTicker}</Link>
           {/* Duplicate for infinite scroll feeling if needed, but simple CSS animation is enough */}
           <span className="ticker-spacer">|</span>
           <Link to="/" className="ticker-link">{breakingNewsTicker}</Link>
        </div>
      </div>

      <style>{`
        .breaking-ticker-container {
          background-color: var(--brand);
          color: #fff;
          display: flex;
          align-items: center;
          height: 40px;
          overflow: hidden;
          position: relative;
          z-index: 50;
        }

        .breaking-label {
          background-color: #000;
          color: #fff;
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.75rem;
          text-transform: uppercase;
          padding: 0 1rem;
          height: 100%;
          display: flex;
          align-items: center;
          position: relative;
          z-index: 2;
          letter-spacing: 0.05em;
        }
        
        .breaking-label::after {
          content: "";
          position: absolute;
          right: -10px;
          top: 0;
          border-top: 20px solid #000;
          border-bottom: 20px solid #000;
          border-right: 10px solid transparent;
        }

        .ticker-wrapper {
          flex: 1;
          overflow: hidden;
          position: relative;
          white-space: nowrap;
        }

        .ticker-content {
          display: inline-block;
          font-family: var(--font-body);
          font-weight: 600;
          font-size: 0.9rem;
          padding-left: 100%;
          animation: tickerSlide 25s linear infinite;
        }
        
        .ticker-content:hover {
          animation-play-state: paused;
        }

        .ticker-link {
          color: #fff;
        }

        .ticker-spacer {
          margin: 0 2rem;
          opacity: 0.5;
        }

        @keyframes tickerSlide {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
};

export default BreakingTicker;
