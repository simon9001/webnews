import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const checkSystemDark = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
};

export const useUiStore = create(
  persist(
    (set) => ({
      darkMode: checkSystemDark(),
      breakingNewsTicker: "BREAKING: Central Bank announces emergency meeting following unexpected market volatility overnight.",
      sidebarOpen: false,

      toggleDarkMode: () => set((state) => {
        const newMode = !state.darkMode;
        if (newMode) {
          document.documentElement.setAttribute('data-theme', 'dark');
        } else {
          document.documentElement.removeAttribute('data-theme');
        }
        return { darkMode: newMode };
      }),
      
      setDarkMode: (isDark) => set(() => {
        if (isDark) {
          document.documentElement.setAttribute('data-theme', 'dark');
        } else {
          document.documentElement.removeAttribute('data-theme');
        }
        return { darkMode: isDark };
      }),

      setBreakingNewsTicker: (text) => set({ breakingNewsTicker: text }),
      
      setSidebarOpen: (isOpen) => set({ sidebarOpen: isOpen }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    }),
    {
      name: 'taarifa_ui_prefs',
      partialize: (state) => ({ 
        darkMode: state.darkMode, 
        breakingNewsTicker: state.breakingNewsTicker 
      }), // only persist these fields
      onRehydrateStorage: () => (state) => {
        if (state) {
          if (state.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
          } else {
            document.documentElement.removeAttribute('data-theme');
          }
        }
      }
    }
  )
);
