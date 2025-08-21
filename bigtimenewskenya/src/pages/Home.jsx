import React, { useState, useEffect } from 'react';
import { articlesService } from '../services/articles';
import ArticleCard from '../components/articles/ArticleCard';
import ArticleList from '../components/articles/ArticleList';
import Loading from '../components/common/Loading';

const Home = () => {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [latestArticles, setLatestArticles] = useState([]);
  const [popularArticles, setPopularArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      setLoading(true);
      const [featuredData, latestData, popularData] = await Promise.all([
        articlesService.getFeaturedArticles(),
        articlesService.getLatestArticles(6),
        articlesService.getPopularArticles(4)
      ]);

      setFeaturedArticles(featuredData.results || []);
      setLatestArticles(latestData.results || []);
      setPopularArticles(popularData.results || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" text="Loading latest news..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <button
          onClick={loadHomeData}
          className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section with Featured Articles */}
      {featuredArticles.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Stories</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredArticles.slice(0, 2).map(article => (
              <ArticleCard key={article.id} article={article} featured />
            ))}
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Latest Articles */}
        <div className="lg:col-span-2">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
            <ArticleList showFilters={false} />
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Popular Articles */}
          {popularArticles.length > 0 && (
            <section className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Popular</h3>
              <div className="space-y-4">
                {popularArticles.map((article, index) => (
                  <div key={article.id} className="flex items-start space-x-3">
                    <span className="text-2xl font-bold text-gray-300 flex-shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-blue-900">
                        <a href={`/article/${article.slug}`}>
                          {article.title}
                        </a>
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {article.author?.first_name || article.author?.username}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Newsletter Signup */}
          <section className="bg-blue-900 rounded-lg shadow-md p-6 text-white">
            <h3 className="text-lg font-semibold mb-3">Stay Updated</h3>
            <p className="text-blue-100 text-sm mb-4">
              Get the latest news delivered to your inbox.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                required
              />
              <button
                type="submit"
                className="w-full bg-white text-blue-900 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </section>

          {/* Categories */}
          <section className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {[
                { name: 'Politics', count: 24 },
                { name: 'Business', count: 18 },
                { name: 'Technology', count: 15 },
                { name: 'Sports', count: 12 },
                { name: 'Entertainment', count: 8 }
              ].map(category => (
                <a
                  key={category.name}
                  href={`/category/${category.name.toLowerCase()}`}
                  className="flex justify-between items-center py-2 text-sm text-gray-700 hover:text-blue-900 transition-colors"
                >
                  <span>{category.name}</span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                    {category.count}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Home;