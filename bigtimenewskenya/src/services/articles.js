// src/services/articles.js
import { apiRequest } from './api.js';

export const articlesService = {
  // Get all articles with optional filters
  getArticles: async (params = {}) => {
    const queryParams = new URLSearchParams();
    
    if (params.search) queryParams.append('search', params.search);
    if (params.ordering) queryParams.append('ordering', params.ordering);
    if (params.page) queryParams.append('page', params.page);
    
    const queryString = queryParams.toString();
    const url = queryString ? `/articles/?${queryString}` : '/articles/';
    
    const data = await apiRequest.get(url);
    return data;
  },

  // Get specific article by slug
  getArticle: async (slug) => {
    const data = await apiRequest.get(`/articles/${slug}/`);
    return data;
  },

  // Create new article
  createArticle: async (articleData) => {
    const data = await apiRequest.post('/articles/create/', articleData);
    return data;
  },

  // Update article
  updateArticle: async (slug, articleData) => {
    const data = await apiRequest.put(`/articles/${slug}/update/`, articleData);
    return data;
  },

  // Partial update article
  patchArticle: async (slug, articleData) => {
    const data = await apiRequest.patch(`/articles/${slug}/update/`, articleData);
    return data;
  },

  // Delete article
  deleteArticle: async (slug) => {
    const data = await apiRequest.delete(`/articles/${slug}/delete/`);
    return data;
  },

  // Add image to article
  addArticleImage: async (slug, imageData) => {
    // For file uploads, we need to use FormData
    const formData = new FormData();
    
    if (imageData.image) formData.append('image', imageData.image);
    if (imageData.caption) formData.append('caption', imageData.caption);
    if (imageData.position !== undefined) formData.append('position', imageData.position);
    if (imageData.article) formData.append('article', imageData.article);
    
    const data = await apiRequest.post(`/articles/${slug}/images/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  // Get categories
  getCategories: async (page = 1) => {
    const data = await apiRequest.get(`/articles/categories/?page=${page}`);
    return data;
  },

  // Get tags
  getTags: async (page = 1) => {
    const data = await apiRequest.get(`/articles/tags/?page=${page}`);
    return data;
  },

  // Search articles
  searchArticles: async (searchTerm, options = {}) => {
    const params = {
      search: searchTerm,
      ...options,
    };
    return await articlesService.getArticles(params);
  },

  // Get featured articles
  getFeaturedArticles: async () => {
    // Assuming we can filter by featured status
    const data = await apiRequest.get('/articles/?is_featured=true');
    return data;
  },

  // Get articles by category
  getArticlesByCategory: async (categoryId, page = 1) => {
    const data = await apiRequest.get(`/articles/?category=${categoryId}&page=${page}`);
    return data;
  },

  // Get articles by author
  getArticlesByAuthor: async (authorId, page = 1) => {
    const data = await apiRequest.get(`/articles/?author=${authorId}&page=${page}`);
    return data;
  },

  // Get latest articles
  getLatestArticles: async (limit = 10) => {
    const data = await apiRequest.get(`/articles/?ordering=-created_at&page_size=${limit}`);
    return data;
  },

  // Get popular articles (by view count)
  getPopularArticles: async (limit = 10) => {
    const data = await apiRequest.get(`/articles/?ordering=-view_count&page_size=${limit}`);
    return data;
  },
};