import React, { useState, useEffect } from 'react';
import { articlesService } from '../../services/articles';
import ArticleCard from './ArticleCard';
import Loading from '../common/Loading';
import Button from '../common/Button';

const ArticleList = ({ category, author, searchTerm, showFilters = true }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState({
    ordering: '-created_at',
    search: searchTerm || ''
  });

  useEffect(() => {
    loadArticles();
  }, [page, filters, category, author]);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const params = { ...filters, page };
      
      if (category) params.category = category;
      if (author) params.author = author;
      
      const response = await articlesService.getArticles(params);
      
      if (page === 1) {
        setArticles(response.results || []);
      } else {
        setArticles(prev => [...prev, ...(response.results || [])]);
      }
      
      setHasMore(!!response.next);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const loadMore = () => {
    setPage(prev => prev + 1);
  };

  if (loading && page === 1) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" text="Loading articles..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <Button onClick={loadArticles}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showFilters && (
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Filter Articles</h3>
          <div className="flex flex-wrap gap-4">
            <select
              value={filters.ordering}
              onChange={(e) => handleFilterChange({ ...filters, ordering: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="-created_at">Newest First</option>
              <option value="created_at">Oldest First</option>
              <option value="-view_count">Most Viewed</option>
              <option value="-likes_count">Most Liked</option>
            </select>
            
            <input
              type="text"
              placeholder="Search articles..."
              value={filters.search}
              onChange={(e) => handleFilterChange({ ...filters, search: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}

      {articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No articles found.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <ArticleCard
                key={article.id}
                article={article}
                featured={index === 0 && page === 1}
              />
            ))}
          </div>

          {hasMore && (
            <div className="text-center mt-8">
              <Button
                onClick={loadMore}
                loading={loading}
                disabled={loading}
              >
                {loading ? 'Loading...' : 'Load More'}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ArticleList;