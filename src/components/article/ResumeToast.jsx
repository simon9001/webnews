import React, { useEffect, useState } from 'react';

const ResumeToast = ({ percent, onResume, onDismiss }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // slide up animation trigger
    const timer = setTimeout(() => setVisible(true), 100);
    
    // auto dismiss
    const dismissTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 300); // give time for animate out
    }, 8000);

    return () => {
      clearTimeout(timer);
      clearTimeout(dismissTimer);
    };
  }, [onDismiss]);

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(onDismiss, 300);
  };

  return (
    <div className={`resume-toast ${visible ? 'visible' : ''}`}>
      <p>You were {Math.round(percent)}% through this article. Resume?</p>
      <div className="toast-actions">
        <button onClick={onResume} className="btn-resume">Resume</button>
        <button onClick={handleDismiss} className="btn-dismiss">Start Over</button>
      </div>

      <style>{`
        .resume-toast {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background-color: var(--surface);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          padding: 1.5rem;
          border-radius: 8px;
          z-index: 500;
          transform: translateY(150%);
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          width: 320px;
        }

        .resume-toast.visible {
          transform: translateY(0);
        }

        .resume-toast p {
          font-family: var(--font-body);
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .toast-actions {
          display: flex;
          gap: 1rem;
        }

        .btn-resume {
          background-color: var(--brand);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-weight: 700;
        }

        .btn-dismiss {
          color: var(--muted);
          padding: 0.5rem 1rem;
        }
        
        @media (max-width: 640px) {
          .resume-toast {
            right: 50%;
            transform: translate(50%, 150%);
            width: calc(100% - 2rem);
          }
          .resume-toast.visible {
            transform: translate(50%, 0);
          }
        }
      `}</style>
    </div>
  );
};

export default ResumeToast;
