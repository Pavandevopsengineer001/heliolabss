import apiClient from './api-client';
import { Product, ApiResponse, PaginatedResponse, ProductFilters } from '@/types';

export const productService = {
  // Get all products with filters
  async getProducts(
    page: number = 1,
    limit: number = 12,
    filters?: ProductFilters,
    sort?: string,
    search?: string
  ) {
    const params: any = {
      page,
      limit,
      sort: sort || '-createdAt',
    };

    if (search) params.search = search;
    if (filters?.category) params.category = filters.category;
    if (filters?.skinType?.length) params.skinType = filters.skinType.join(',');
    if (filters?.skinConcern?.length) params.skinConcern = filters.skinConcern.join(',');
    if (filters?.minPrice) params.minPrice = filters.minPrice;
    if (filters?.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters?.rating) params.rating = filters.rating;
    if (filters?.isBestSeller) params.isBestSeller = true;
    if (filters?.isNew) params.isNew = true;
    if (filters?.isOnOffer) params.isOnOffer = true;
    if (filters?.spfLevel) params.spfLevel = filters.spfLevel;

    const response = await apiClient.get<ApiResponse<PaginatedResponse<Product>>>(
      '/products',
      { params }
    );

    return response.data.data;
  },

  // Get single product by slug
  async getProductBySlug(slug: string) {
    const response = await apiClient.get<ApiResponse<Product>>(`/products/${slug}`);
    return response.data.data;
  },

  // Get related products
  async getRelatedProducts(productId: string, limit: number = 4) {
    const response = await apiClient.get<ApiResponse<Product[]>>(
      `/products/${productId}/related`,
      { params: { limit } }
    );
    return response.data.data;
  },

  // Get best sellers
  async getBestSellers(limit: number = 8) {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products/best-sellers', {
      params: { limit },
    });
    return response.data.data;
  },

  // Get featured products
  async getFeaturedProducts(limit: number = 8) {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products/featured', {
      params: { limit },
    });
    return response.data.data;
  },

  // Get new arrivals
  async getNewArrivals(limit: number = 8) {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products/new-arrivals', {
      params: { limit },
    });
    return response.data.data;
  },

  // Search products
  async searchProducts(query: string, limit: number = 20) {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products/search', {
      params: { q: query, limit },
    });
    return response.data.data;
  },
};

export const categoryService = {
  // Get all categories
  async getCategories() {
    const response = await apiClient.get('/categories');
    return response.data.data;
  },

  // Get category by slug
  async getCategoryBySlug(slug: string) {
    const response = await apiClient.get(`/categories/${slug}`);
    return response.data.data;
  },
};

export const bannerService = {
  // Get active banners
  async getActiveBanners() {
    const response = await apiClient.get('/banners');
    return response.data.data;
  },
};

export const blogService = {
  // Get blog posts
  async getBlogPosts(page: number = 1, limit: number = 10) {
    const response = await apiClient.get('/blog', {
      params: { page, limit },
    });
    return response.data.data;
  },

  // Get blog post by slug
  async getBlogPostBySlug(slug: string) {
    const response = await apiClient.get(`/blog/${slug}`);
    return response.data.data;
  },

  // Get related blog posts
  async getRelatedBlogPosts(postId: string, limit: number = 3) {
    const response = await apiClient.get(`/blog/${postId}/related`, {
      params: { limit },
    });
    return response.data.data;
  },
};

export const reviewService = {
  // Get product reviews
  async getProductReviews(productId: string, page: number = 1, limit: number = 10) {
    const response = await apiClient.get(`/reviews/product/${productId}`, {
      params: { page, limit },
    });
    return response.data.data;
  },

  // Submit review
  async submitReview(productId: string, reviewData: any) {
    const response = await apiClient.post('/reviews', {
      productId,
      ...reviewData,
    });
    return response.data.data;
  },
};
