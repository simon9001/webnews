import React, { useEffect, useState, useRef } from 'react';
import { useReadingProgressStore } from '../../store/readingProgressStore';

const ReadingProgress = ({ articleId }) => {
  const [progress, setProgress] = useState(0);
  const { getProgress } = useReadingProgressStore();

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      
      const maxScroll = documentHeight - windowHeight;
      const currentProgress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      
      setProgress(Math.min(100, Math.max(0, currentProgress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Set initial from scroll if page loaded halfway
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [articleId]);

  return (
    <div 
      className="reading-progress-bar" 
      style={{ width: `${progress}%` }}
    >
      <style>{`
        .reading-progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          height: 4px;
          background-color: var(--progress-bar);
          z-index: 100;
          transition: width 0.1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ReadingProgress;
