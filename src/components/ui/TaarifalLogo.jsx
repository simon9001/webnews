import React from 'react';

const TaarifalLogo = ({ variant = 'light', size = 'md', showTagline = false }) => {
  // Scaling factors
  const scales = { sm: 0.65, md: 1, lg: 1.4 };
  const scale = scales[size] || 1;

  // Colors
  const isRed = variant === 'red';
  const isDark = variant === 'dark';
  
  const markColor = isRed ? '#FFFFFF' : '#C8102E'; // C8102E is brand red
  const textColor = isRed ? '#FFFFFF' : (isDark ? '#FFFFFF' : '#0D0D0D');
  const taglineColor = isRed ? 'rgba(255,255,255,0.7)' : '#888888';

  // Font sizes
  const textSizes = { sm: 22, md: 32, lg: 46 };
  const fontSize = textSizes[size] || 32;

  return (
    <div className="taarifa-brand-wrapper" style={{ display: 'inline-flex', alignItems: 'center', gap: `${10 * scale}px` }}>
      
      {/* PART A - SIGNAL MARK */}
      <svg 
        width={60 * scale} 
        height={40 * scale} 
        viewBox="0 0 60 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <g stroke={markColor} strokeWidth="2.5" strokeLinecap="round">
          {/* Base horizontal line */}
          <line x1="22" y1="38" x2="38" y2="38" />
          
          {/* Vertical line */}
          <line x1="30" y1="27" x2="30" y2="38" />
          
          {/* Central circle */}
          <circle cx="30" cy="24" r="3.5" fill={markColor} stroke="none" />
          
          {/* Arc 3 (inner, 100% opacity, r=9) */}
          <path d="M21 24 C21 19.0294 25.0294 15 30 15 C34.9706 15 39 19.0294 39 24" />
          
          {/* Arc 2 (mid, 65% opacity, r=18) */}
          <path d="M12 24 C12 14.0589 19.0589 7 30 7 C40.9411 7 48 14.0589 48 24" opacity="0.65" />
          
          {/* Arc 1 (outer, 30% opacity, r=28) */}
          <path d="M2 24 C2 8.536 14.536 -4 30 -4 C45.464 -4 58 8.536 58 24" opacity="0.30" />
        </g>
      </svg>
      
      {/* Container for wordmark and tagline */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        
        {/* PART B - WORDMARK */}
        <div style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontWeight: 700,
          letterSpacing: '-0.5px',
          color: textColor,
          fontSize: `${fontSize}px`,
          lineHeight: 1
        }}>
          TAARIFA
        </div>
        
        {/* Red underline bar */}
        <div style={{
          width: '100%',
          height: '3px',
          backgroundColor: '#C8102E',
          borderRadius: '2px',
          marginTop: '2px'
        }} />
        
      </div>
      
      {/* PART C - TAGLINE */}
      {showTagline && (
        <div style={{
          fontFamily: 'var(--font-ui), inherit',
          fontSize: '10px',
          letterSpacing: '0.22em',
          color: taglineColor,
          marginLeft: '8px',
          alignSelf: 'flex-end',
          marginBottom: '5px' // align vertically near the underline / wordmark bottom
        }}>
          BE INFORMED.
        </div>
      )}
      
    </div>
  );
};

export default TaarifalLogo;

// USAGE EXAMPLES:
// <TaarifalLogo />                          — light, medium, no tagline
// <TaarifalLogo variant="dark" />           — white text on dark bg
// <TaarifalLogo variant="red" size="lg" showTagline />   — full brand stamp
