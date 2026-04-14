import { create } from 'zustand';
import { dataService } from '../services/dataService';

export const useArticleStore = create((set, get) => ({
  articles: dataService.loadArticles(),
  
  setArticles: (newArticles) => {
    set({ articles: newArticles });
    dataService.saveArticles(newArticles);
  },
  
  addArticle: (article) => {
    const current = get().articles;
    const updated = [article, ...current];
    set({ articles: updated });
    dataService.saveArticles(updated);
  },

  updateArticle: (id, updates) => {
    const current = get().articles;
    const updated = current.map(art => 
      art.id === id ? { ...art, ...updates, updatedAt: new Date().toISOString() } : art
    );
    set({ articles: updated });
    dataService.saveArticles(updated);
  },

  deleteArticle: (id) => {
    const current = get().articles;
    const updated = current.filter(art => art.id !== id);
    set({ articles: updated });
    dataService.saveArticles(updated);
  },

  getByCategory: (slug) => {
    return get().articles.filter(article => article.category.toLowerCase() === slug.toLowerCase());
  },

  getById: (id) => {
    return get().articles.find(article => article.id === id);
  },
  
  getFeatured: () => {
    return get().articles.filter(article => article.isFeatured);
  },

  getBreaking: () => {
    return get().articles.filter(article => article.isBreaking);
  },

  search: (query) => {
    if (!query) return get().articles;
    const lowerQuery = query.toLowerCase();
    return get().articles.filter(
      article => 
        article.title.toLowerCase().includes(lowerQuery) || 
        article.summary.toLowerCase().includes(lowerQuery) ||
        (article.tags && article.tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
    );
  },

  resetDatabase: () => {
    const original = dataService.resetToOriginal();
    set({ articles: original });
  }
}));
