import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useReadingProgressStore = create(
  persist(
    (set, get) => ({
      readingHistory: {},

      updateProgress: (articleId, scrollPercent, title, imageUrl) => {
        set((state) => ({
          readingHistory: {
            ...state.readingHistory,
            [articleId]: {
              scrollPercent,
              lastRead: new Date().toISOString(),
              title,
              imageUrl,
            },
          },
        }));
      },

      getProgress: (articleId) => {
        const history = get().readingHistory[articleId];
        return history ? history.scrollPercent : 0;
      },

      getLastRead: () => {
        const history = get().readingHistory;
        const entries = Object.entries(history);
        if (entries.length === 0) return null;

        // Sort by lastRead descending
        entries.sort((a, b) => {
          return new Date(b[1].lastRead) - new Date(a[1].lastRead);
        });

        const [id, data] = entries[0];
        return { id, ...data };
      },

      clearHistory: () => {
        set({ readingHistory: {} });
      },
    }),
    {
      name: 'taarifa_reading_progress', // name of item in the storage (must be unique)
    }
  )
);
