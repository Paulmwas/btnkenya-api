import React from 'react';
import { useParams } from 'react-router-dom';
import ArticleDetail from '../components/articles/ArticleDetail';

const ArticlePage = () => {
  const { slug } = useParams();

  return (
    <div className="min-h-screen bg-gray-50">
      <ArticleDetail slug={slug} />
    </div>
  );
};

export default ArticlePage;