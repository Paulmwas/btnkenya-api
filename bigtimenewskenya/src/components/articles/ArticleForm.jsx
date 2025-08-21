import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { articlesService } from '../../services/articles';
import { validators } from '../../utils/validators';
import Input from '../common/Input';
import Button from '../common/Button';
import Loading from '../common/Loading';

const ArticleForm = ({ edit = false }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    categories: [],
    tags: [],
    status: 'draft',
    image: null
  });

  const [errors, setErrors] = useState({});

  const loadFormData = useCallback(async () => {
    if (edit && slug) {
      try {
        setLoading(true);
        const article = await articlesService.getArticle(slug);
        setFormData({
          title: article.title || '',
          content: article.content || '',
          excerpt: article.excerpt || '',
          categories: article.categories?.map(c => c.id) || [],
          tags: article.tags?.map(t => t.id) || [],
          status: article.status || 'draft',
          image: article.image || null
        });
      } catch (err) {
        setError(err.message || 'Failed to load article');
      } finally {
        setLoading(false);
      }
    }
  }, [edit, slug]);

  const loadCategoriesAndTags = useCallback(async () => {
    try {
      const [categoriesData, tagsData] = await Promise.all([
        articlesService.getCategories(),
        articlesService.getTags()
      ]);
      setCategories(categoriesData.results || []);
      setTags(tagsData.results || []);
    } catch (err) {
      console.error('Failed to load categories/tags:', err);
    }
  }, []);

  useEffect(() => {
    loadFormData();
    loadCategoriesAndTags();
  }, [loadFormData, loadCategoriesAndTags]);

  // ... rest of the component remains the same
  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'title':
        error = validators.required(value, 'Title') || 
                validators.minLength(value, 10, 'Title') ||
                validators.maxLength(value, 200, 'Title');
        break;
      case 'content':
        error = validators.required(value, 'Content') || 
                validators.minLength(value, 100, 'Content');
        break;
      case 'excerpt':
        error = validators.maxLength(value, 300, 'Excerpt');
        break;
      default:
        break;
    }
    
    return error;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'checkbox') {
      const field = name;
      setFormData(prev => ({
        ...prev,
        [field]: checked
          ? [...prev[field], value]
          : prev[field].filter(item => item !== value)
      }));
    } else if (type === 'file') {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      
      // Validate field
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== 'image') {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitting(false);
      return;
    }

    try {
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'categories' || key === 'tags') {
          formData[key].forEach(item => submitData.append(key, item));
        } else if (key === 'image' && formData[key]) {
          submitData.append(key, formData[key]);
        } else if (formData[key] !== null) {
          submitData.append(key, formData[key]);
        }
      });

      if (edit) {
        await articlesService.updateArticle(slug, submitData);
      } else {
        await articlesService.createArticle(submitData);
      }

      navigate(edit ? `/article/${slug}` : '/');
    } catch (err) {
      setError(err.message || 'Failed to save article');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" text="Loading..." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          {edit ? 'Edit Article' : 'Create New Article'}
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            error={errors.title}
            placeholder="Enter article title"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              rows={15}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Write your article content here..."
              required
            />
            {errors.content && (
              <p className="text-sm text-red-600 mt-1">{errors.content}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Excerpt (optional)
            </label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Brief summary of your article..."
            />
            {errors.excerpt && (
              <p className="text-sm text-red-600 mt-1">{errors.excerpt}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categories
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {categories.map(category => (
                <label key={category.id} className="flex items-center">
                  <input
                    type="checkbox"
                    name="categories"
                    value={category.id}
                    checked={formData.categories.includes(category.id)}
                    onChange={handleInputChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{category.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <label key={tag.id} className="flex items-center">
                  <input
                    type="checkbox"
                    name="tags"
                    value={tag.id}
                    checked={formData.tags.includes(tag.id)}
                    onChange={handleInputChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-1 text-sm text-gray-700">#{tag.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Featured Image
            </label>
            <input
              type="file"
              name="image"
              onChange={handleInputChange}
              accept="image/*"
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          <div className="flex space-x-4 pt-6">
            <Button
              type="submit"
              loading={submitting}
              disabled={submitting}
            >
              {edit ? 'Update Article' : 'Create Article'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ArticleForm;