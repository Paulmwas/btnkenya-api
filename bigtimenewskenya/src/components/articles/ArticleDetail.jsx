import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { articlesService } from '../../services/articles';
import { formatDate, getTimeAgo } from '../../utils/helpers';
import Loading from '../common/Loading';
import Button from '../common/Button';

const ArticleDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);

  const loadArticle = useCallback(async () => {
    try {
      setLoading(true);
      const articleData = await articlesService.getArticle(slug);
      setArticle(articleData);

      if (articleData.categories?.[0]?.id) {
        const relatedData = await articlesService.getArticles({
          category: articleData.categories[0].id,
          page_size: 3,
        });
        setRelatedArticles(relatedData.results || []);
      } else {
        setRelatedArticles([]);
      }

      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load article');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadArticle();
  }, [loadArticle]);


  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" text="Loading article..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <Button onClick={loadArticle}>Try Again</Button>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Article not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Article Header */}
      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        {article.image && (
          <div className="relative h-64 sm:h-96">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                {article.categories?.map(category => (
                  <span
                    key={category.id}
                    className="px-3 py-1 bg-blue-900 text-white text-sm font-medium rounded-full"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {article.title}
              </h1>
              <div className="flex items-center text-white text-sm">
                <span>By {article.author?.first_name || article.author?.username}</span>
                <span className="mx-2">•</span>
                <span>{formatDate(article.created_at)}</span>
                <span className="mx-2">•</span>
                <span>{getTimeAgo(article.created_at)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Article Content */}
        <div className="p-6">
          <div 
            className="prose prose-lg max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Article Footer */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <span>👁️ {article.view_count || 0} views</span>
                  <span>❤️ {article.likes_count || 0} likes</span>
                  <span>💬 {article.comments_count || 0} comments</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  Like
                </Button>
              </div>
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Tags:</h4>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map(tag => (
                    <span
                      key={tag.id}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles
              .filter(related => related.slug !== article.slug)
              .slice(0, 3)
              .map(relatedArticle => (
                <div key={relatedArticle.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  {relatedArticle.image && (
                    <img
                      src={relatedArticle.image}
                      alt={relatedArticle.title}
                      className="w-full h-32 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      <a 
                        href={`/article/${relatedArticle.slug}`}
                        className="hover:text-blue-900 transition-colors"
                      >
                        {relatedArticle.title}
                      </a>
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 mt-2">
                      <span>{getTimeAgo(relatedArticle.created_at)}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Comments Section */}
      <div className="mt-12 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Comments ({article.comments_count || 0})
        </h3>
        
        <div className="space-y-4">
          {/* Comment form would go here */}
          <div className="border border-gray-200 rounded-lg p-4 text-center">
            <p className="text-gray-500">Sign in to leave a comment</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;