import React, { useState, useEffect } from 'react';
import { useArticleStore } from '../store/articleStore';

const CATEGORIES = [
  'business', 'politics', 'trending', 'sports', 
  'entertainment', 'technology', 'health'
];

const initialForm = {
  title: '', slug: '', category: 'trending', subcategory: '',
  summary: '', body: '', author: '', publishedAt: '',
  imageUrl: '', imageCaption: '', tags: '',
  isBreaking: false, isFeatured: false, readTimeMinutes: 3
};

const ArticleForm = ({ articleToEdit, onCancel, onSave }) => {
  const [formData, setFormData] = useState(initialForm);
  const { addArticle, updateArticle } = useArticleStore();

  useEffect(() => {
    if (articleToEdit) {
      setFormData({
        ...articleToEdit,
        publishedAt: articleToEdit.publishedAt.substring(0, 16), // datetime-local format
        tags: articleToEdit.tags ? articleToEdit.tags.join(', ') : ''
      });
    } else {
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      setFormData({
        ...initialForm,
        publishedAt: now.toISOString().substring(0, 16)
      });
    }
  }, [articleToEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newVal = type === 'checkbox' ? checked : value;
    
    setFormData(prev => {
      const updated = { ...prev, [name]: newVal };
      // Auto-generate slug if title changed
      if (name === 'title' && !articleToEdit) {
        updated.slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      }
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const finalData = {
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      publishedAt: new Date(formData.publishedAt).toISOString()
    };

    if (articleToEdit) {
      updateArticle(articleToEdit.id, finalData);
    } else {
      const uuid = crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now();
      
      // Support dummy image url if empty
      if (!finalData.imageUrl) {
        finalData.imageUrl = `https://picsum.photos/seed/${uuid}/800/450`;
      }
      
      addArticle({
        id: uuid,
        ...finalData,
        views: 0
      });
    }
    
    onSave();
  };

  return (
    <div className="article-form-container">
      <div className="form-header">
        <h2>{articleToEdit ? 'Edit Article' : 'Create New Article'}</h2>
        <button type="button" onClick={onCancel} className="btn-cancel">Cancel</button>
      </div>

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-grid">
          <div className="form-group col-span-2">
            <label>Title</label>
            <input type="text" name="title" required value={formData.title} onChange={handleChange} />
          </div>

          <div className="form-group col-span-2">
            <label>Slug</label>
            <input type="text" name="slug" required value={formData.slug} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" required value={formData.category} onChange={handleChange}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>Subcategory</label>
            <input type="text" name="subcategory" value={formData.subcategory} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Author</label>
            <input type="text" name="author" required value={formData.author} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Publish Date</label>
            <input type="datetime-local" name="publishedAt" required value={formData.publishedAt} onChange={handleChange} />
          </div>

          <div className="form-group col-span-2">
            <label>Summary (2-3 sentences)</label>
            <textarea name="summary" required rows="3" value={formData.summary} onChange={handleChange}></textarea>
          </div>

          <div className="form-group col-span-2">
            <label>Body (HTML accepted)</label>
            <textarea name="body" required rows="10" value={formData.body} onChange={handleChange}></textarea>
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="Leave blank for random placeholder" />
          </div>

          <div className="form-group">
            <label>Image Caption</label>
            <input type="text" name="imageCaption" value={formData.imageCaption} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Tags (Comma separated)</label>
            <input type="text" name="tags" value={formData.tags} onChange={handleChange} placeholder="e.g. Economy, Startups" />
          </div>

          <div className="form-group">
            <label>Read Time (Minutes)</label>
            <input type="number" name="readTimeMinutes" min="1" required value={formData.readTimeMinutes} onChange={handleChange} />
          </div>

          <div className="form-group checkboxes col-span-2">
            <label className="checkbox-label">
              <input type="checkbox" name="isBreaking" checked={formData.isBreaking} onChange={handleChange} />
              Breaking News
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} />
              Featured (Hero section)
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {articleToEdit ? 'Save Changes' : 'Publish Article'}
          </button>
        </div>
      </form>

      <style>{`
        .article-form-container {
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 2rem;
        }

        .form-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1rem;
        }

        .btn-cancel {
          padding: 0.5rem 1rem;
          color: var(--muted);
          border: 1px solid var(--border);
          border-radius: 4px;
        }

        .btn-cancel:hover {
          background: var(--bg);
          color: var(--text);
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .col-span-2 {
            grid-column: 1 / -1 !important;
          }
        }

        .col-span-2 {
          grid-column: span 2;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          text-transform: uppercase;
          color: var(--muted);
        }

        .form-group input[type="text"],
        .form-group input[type="url"],
        .form-group input[type="number"],
        .form-group input[type="datetime-local"],
        .form-group select,
        .form-group textarea {
          padding: 0.75rem;
          border: 1px solid var(--border);
          border-radius: 4px;
          background-color: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
        }

        .form-group textarea {
          resize: vertical;
          font-family: var(--font-mono); /* easier to write html */
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: var(--brand);
        }

        .checkboxes {
          flex-direction: row;
          gap: 2rem;
          padding: 1rem 0;
          border-top: 1px dashed var(--border);
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text) !important;
          font-size: 1rem !important;
          cursor: pointer;
        }

        .form-actions {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: flex-end;
        }
      `}</style>
    </div>
  );
};

export default ArticleForm;
