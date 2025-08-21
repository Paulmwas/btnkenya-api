import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, generateExcerpt } from '../../utils/helpers';

const ArticleCard = ({ article, featured = false }) => {
  if (featured) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
        {article.image && (
          <div className="relative h-48 sm:h-64">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-blue-900 text-white px-3 py-1 text-sm font-medium rounded-full">
                Featured
              </span>
            </div>
          </div>
        )}
        <div className="p-6">
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <span>{formatDate(article.created_at)}</span>
            <span className="mx-2">•</span>
            <span>{article.author?.first_name || article.author?.username}</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-900 transition-colors">
            <Link to={`/article/${article.slug}`}>
              {article.title}
            </Link>
          </h2>
          <p className="text-gray-600 mb-4 line-clamp-3">
            {generateExcerpt(article.content)}
          </p>
          <div className="flex items-center justify-between">
            <Link
              to={`/article/${article.slug}`}
              className="text-blue-900 hover:text-blue-700 font-medium transition-colors"
            >
              Read more →
            </Link>
            <div className="flex items-center space-x-2">
              {article.categories?.slice(0, 2).map(category => (
                <span
                  key={category.id}
                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded"
                >
                  {category.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {article.image && (
        <div className="relative h-48">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <span>{formatDate(article.created_at)}</span>
          <span className="mx-2">•</span>
          <span>{article.author?.first_name || article.author?.username}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-blue-900 transition-colors line-clamp-2">
          <Link to={`/article/${article.slug}`}>
            {article.title}
          </Link>
        </h3>
        <p className="text-gray-600 mb-3 text-sm line-clamp-3">
          {generateExcerpt(article.content, 100)}
        </p>
        <div className="flex items-center justify-between">
          <Link
            to={`/article/${article.slug}`}
            className="text-blue-900 hover:text-blue-700 text-sm font-medium transition-colors"
          >
            Read more
          </Link>
          <div className="flex items-center space-x-1">
            {article.categories?.slice(0, 1).map(category => (
              <span
                key={category.id}
                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded"
              >
                {category.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;