import React from 'react';
import { useUiStore } from '../../store/uiStore';
import { Link } from 'react-router-dom';

const BreakingTicker = () => {
  const { breakingNewsTicker } = useUiStore();

  if (!breakingNewsTicker) return null;

  return (
    <div className="bg-brand" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: '34px' }}>
        <div className="ticker-label">BREAKING</div>
        <div className="ticker-track" style={{ flex: 1, paddingLeft: '16px' }}>
          <div className="ticker-content" aria-hidden="true">
            <Link to="/" style={{ color: '#FFF' }}>{breakingNewsTicker}</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreakingTicker;
