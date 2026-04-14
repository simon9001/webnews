import rawArticles from '../data/articles.json';

const STORAGE_KEY = 'taarifa_articles';

export const dataService = {
  /**
   * Loads articles from localStorage if they exist, otherwise falls back to the imported JSON file
   * and initializes localStorage.
   */
  loadArticles: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      // If none in localStorage, set the initial data and return it
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rawArticles));
      return rawArticles;
    } catch (error) {
      console.error('Error loading articles from local storage:', error);
      return rawArticles;
    }
  },

  /**
   * Saves articles to localStorage and triggers a download of the new JSON array
   * so the dev can update the source code offline database.
   */
  saveArticles: (articles) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
      dataService.downloadJSON(articles);
    } catch (error) {
      console.error('Error saving articles:', error);
    }
  },

  /**
   * Helper to trigger a browser download of the updated JSON state
   */
  downloadJSON: (data) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "articles.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  },

  /**
   * Resets the article database back to the initial imported JSON state
   */
  resetToOriginal: () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rawArticles));
    return rawArticles;
  }
};
