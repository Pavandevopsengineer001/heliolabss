// Product related types
export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: string[];
  thumbnail: string;
  ingredients: Ingredient[];
  howToUse: string;
  benefits: string[];
  skinType: string[];
  skinConcern: string[];
  spfLevel?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isBestSeller: boolean;
  isNew: boolean;
  isOnOffer: boolean;
  clinicalBadges: string[];
  doctorRecommended: boolean;
  relatedProducts: string[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Ingredient {
  name: string;
  percentage?: number;
  benefit: string;
}

export interface CartItem {
  productId: string;
  product?: Product;
  quantity: number;
  price: number;
  addedAt: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  paymentMethod: 'razorpay' | 'cod' | 'upi';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  billingAddress: Address;
  couponCode?: string;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deliveredAt?: string;
}

export interface Address {
  _id?: string;
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
  isDefault?: boolean;
  type?: 'shipping' | 'billing';
}

export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  profileImage?: string;
  addresses: Address[];
  savedCards: SavedCard[];
  wishlist: string[];
  referralCode: string;
  referredBy?: string;
  role: 'customer' | 'admin' | 'subadmin' | 'support';
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
  isVerified: boolean;
  isActive: boolean;
}

export interface SavedCard {
  _id: string;
  cardNumber: string;
  cardHolder: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

export interface Coupon {
  _id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  maxUses?: number;
  currentUses: number;
  expiryDate: string;
  isActive: boolean;
  applicableProducts?: string[];
  applicableCategories?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  _id: string;
  productId: string;
  userId: string;
  userName: string;
  userImage?: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  helpful: number;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  parentCategory?: string;
  subcategories: string[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Banner {
  _id: string;
  title: string;
  description?: string;
  image: string;
  mobileImage?: string;
  link?: string;
  position: number;
  isActive: boolean;
  type: 'hero' | 'featured' | 'offer';
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    image: string;
  };
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  readTime: number;
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// Filter types
export interface ProductFilters {
  category?: string;
  skinType?: string[];
  skinConcern?: string[];
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  isOnOffer?: boolean;
  spfLevel?: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sort?: string;
  search?: string;
}
