import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';

const DarkModeToggle = () => {
  const { darkMode, toggleDarkMode } = useUiStore();

  return (
    <button 
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        border: 'none',
        color: 'var(--text)',
        padding: '0.5rem',
        cursor: 'pointer',
        transition: 'color 0.2s ease',
      }}
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

export default DarkModeToggle;
