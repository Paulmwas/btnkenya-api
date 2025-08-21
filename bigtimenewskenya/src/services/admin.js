// src/services/admin.js
import { apiRequest } from './api.js';

export const adminService = {
  // Article Management
  articles: {
    // Get all articles (admin view)
    getAll: async (page = 1) => {
      const data = await apiRequest.get(`/articles/admin/articles/?page=${page}`);
      return data;
    },

    // Get specific article (admin view)
    get: async (slug) => {
      const data = await apiRequest.get(`/articles/admin/articles/${slug}/`);
      return data;
    },

    // Update article (admin)
    update: async (slug, articleData) => {
      const data = await apiRequest.put(`/articles/admin/articles/${slug}/`, articleData);
      return data;
    },

    // Partial update article (admin)
    patch: async (slug, articleData) => {
      const data = await apiRequest.patch(`/articles/admin/articles/${slug}/`, articleData);
      return data;
    },

    // Delete article (admin)
    delete: async (slug) => {
      const data = await apiRequest.delete(`/articles/admin/articles/${slug}/`);
      return data;
    },
  },

  // Category Management
  categories: {
    // Create new category
    create: async (categoryData) => {
      const data = await apiRequest.post('/articles/admin/categories/', categoryData);
      return data;
    },

    // Get all categories (for management)
    getAll: async () => {
      const data = await apiRequest.get('/articles/categories/');
      return data;
    },
  },

  // Tag Management
  tags: {
    // Create new tag
    create: async (tagData) => {
      const data = await apiRequest.post('/articles/admin/tags/', tagData);
      return data;
    },

    // Get all tags (for management)
    getAll: async () => {
      const data = await apiRequest.get('/articles/tags/');
      return data;
    },
  },

  // Author Management
  authors: {
    // Get all authors for approval
    getAll: async (page = 1) => {
      const data = await apiRequest.get(`/auth/admin/authors/?page=${page}`);
      return data;
    },

    // Get specific author details
    get: async (authorId) => {
      const data = await apiRequest.get(`/auth/admin/authors/${authorId}/`);
      return data;
    },

    // Create/approve author
    create: async (authorData) => {
      const data = await apiRequest.post('/auth/admin/authors/', authorData);
      return data;
    },

    // Update author details
    update: async (authorId, authorData) => {
      const data = await apiRequest.put(`/auth/admin/authors/${authorId}/`, authorData);
      return data;
    },

    // Partial update author
    patch: async (authorId, authorData) => {
      const data = await apiRequest.patch(`/auth/admin/authors/${authorId}/`, authorData);
      return data;
    },

    // Approve author
    approve: async (authorId) => {
      const data = await apiRequest.patch(`/auth/admin/authors/${authorId}/`, {
        is_approved: true,
      });
      return data;
    },

    // Reject author
    reject: async (authorId) => {
      const data = await apiRequest.patch(`/auth/admin/authors/${authorId}/`, {
        is_approved: false,
      });
      return data;
    },

    // Change author type
    changeUserType: async (authorId, userType) => {
      const data = await apiRequest.patch(`/auth/admin/authors/${authorId}/`, {
        user_type: userType,
      });
      return data;
    },
  },

  // Dashboard Analytics (you might want to create these endpoints)
  dashboard: {
    // Get dashboard stats
    getStats: async () => {
      // Since there's no specific dashboard endpoint, we'll aggregate data
      const [articles, authors, categories] = await Promise.all([
        apiRequest.get('/articles/admin/articles/?page=1'),
        apiRequest.get('/auth/admin/authors/?page=1'),
        apiRequest.get('/articles/categories/?page=1'),
      ]);

      return {
        totalArticles: articles.count || 0,
        totalAuthors: authors.count || 0,
        totalCategories: categories.count || 0,
        recentArticles: articles.results?.slice(0, 5) || [],
        pendingAuthors: authors.results?.filter(author => !author.is_approved) || [],
      };
    },
  },

  // Content moderation helpers
  moderation: {
    // Bulk approve articles
    bulkApproveArticles: async (articleSlugs) => {
      const promises = articleSlugs.map(slug => 
        apiRequest.patch(`/articles/admin/articles/${slug}/`, { status: 'published' })
      );
      return await Promise.allSettled(promises);
    },

    // Bulk reject articles
    bulkRejectArticles: async (articleSlugs) => {
      const promises = articleSlugs.map(slug => 
        apiRequest.patch(`/articles/admin/articles/${slug}/`, { status: 'draft' })
      );
      return await Promise.allSettled(promises);
    },

    // Bulk approve authors
    bulkApproveAuthors: async (authorIds) => {
      const promises = authorIds.map(id => 
        apiRequest.patch(`/auth/admin/authors/${id}/`, { is_approved: true })
      );
      return await Promise.allSettled(promises);
    },
  },
};