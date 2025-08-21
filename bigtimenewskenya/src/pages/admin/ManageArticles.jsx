import React from 'react';
import ArticleList from '../components/articles/ArticleList';

const ManageArticles = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Articles</h1>
          <ArticleList showFilters={true} />
        </div>
      </div>
    </div>
  );
};

export default ManageArticles;