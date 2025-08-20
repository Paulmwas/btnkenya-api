from django.urls import path
from . import views

urlpatterns = [
    # Public endpoints
    path('', views.ArticleListView.as_view(), name='article-list'),
    path('<slug:slug>/', views.ArticleDetailView.as_view(), name='article-detail'),
    path('categories/', views.CategoryListView.as_view(), name='category-list'),
    path('tags/', views.TagListView.as_view(), name='tag-list'),
    
    # Author endpoints
    path('create/', views.ArticleCreateView.as_view(), name='article-create'),
    path('<slug:slug>/update/', views.ArticleUpdateView.as_view(), name='article-update'),
    path('<slug:slug>/delete/', views.ArticleDeleteView.as_view(), name='article-delete'),
    path('<slug:slug>/images/', views.ArticleImageCreateView.as_view(), name='article-image-create'),
    
    # Admin endpoints
    path('admin/categories/', views.CategoryCreateView.as_view(), name='category-create'),
    path('admin/tags/', views.TagCreateView.as_view(), name='tag-create'),
    path('admin/articles/', views.AdminArticleListView.as_view(), name='admin-article-list'),
    path('admin/articles/<slug:slug>/', views.AdminArticleDetailView.as_view(), name='admin-article-detail'),
]