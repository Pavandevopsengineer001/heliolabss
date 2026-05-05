# HelioLabs Implementation Guide

## Project Overview

HelioLabs is a premium D2C eCommerce platform built with Next.js 14, Express.js, and MongoDB. The application is designed to be production-ready, scalable, and fully featured for a high-growth skincare brand.

## Architecture Overview

### Frontend Architecture
- **Next.js 14 App Router** for server and client components
- **TailwindCSS** for utility-first styling
- **Zustand** for lightweight state management
- **Framer Motion** for smooth animations
- **TypeScript** for type safety

### Backend Architecture
- **Express.js** for REST API
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Middleware-based** request processing
- **Service layer** for business logic separation

### Database Design
- **Product**: Comprehensive product data with SEO fields
- **User**: Customer profiles with multiple addresses
- **Order**: Order management with payment tracking
- **Review**: Product reviews with ratings
- **Category**: Hierarchical product categories
- **Coupon**: Promotional code management
- **Banner**: Marketing banners
- **BlogPost**: Content management system

## Setup Instructions

### Prerequisites
- Node.js 18.x or higher
- MongoDB 5.0+
- npm or yarn
- Git

### 1. Clone and Initialize

```bash
cd /path/to/heliolabss

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Environment Configuration

**Frontend** (frontend/.env.local):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_RAZORPAY_KEY=your_razorpay_key
NEXT_PUBLIC_GA_ID=your_google_analytics_id
NEXT_PUBLIC_BRAND_NAME=HelioLabs
```

**Backend** (backend/.env):
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/heliolabs
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d

# Email Configuration (Gmail example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@heliolabs.com

# Payment Gateway
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

# Cloud Storage
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# CORS
CORS_ORIGIN=http://localhost:3000,https://heliolabs.com
```

### 3. Start Development Servers

**Terminal 1 - Frontend**:
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

**Terminal 2 - Backend**:
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:3001`

## Feature Implementation Status

### ✅ Completed
- [x] Frontend project setup with Next.js
- [x] Backend project setup with Express
- [x] Database models for all entities
- [x] Authentication middleware
- [x] Basic API routes structure
- [x] Homepage with hero section
- [x] Shop page with filtering
- [x] Product card component
- [x] Login/Signup pages
- [x] About page
- [x] FAQ page
- [x] Contact page
- [x] Privacy & Terms pages
- [x] Global styling with Tailwind
- [x] UI components setup
- [x] Zustand store setup
- [x] API service layer

### 🔄 In Progress / To Do

#### Priority 1 (Critical)
- [ ] Complete Auth API (signup, login, email verification)
- [ ] Complete Product API (CRUD operations)
- [ ] Complete Order API (create, retrieve, update)
- [ ] Payment Gateway Integration (Razorpay)
- [ ] Product Details Page
- [ ] Shopping Cart Implementation
- [ ] Checkout Flow

#### Priority 2 (High)
- [ ] Admin Dashboard (all modules)
- [ ] Order Management System
- [ ] Inventory Management
- [ ] Review & Rating System
- [ ] User Account Management
- [ ] Wishlist functionality
- [ ] Search functionality (Algolia integration)
- [ ] Email notifications

#### Priority 3 (Medium)
- [ ] Blog System
- [ ] Programmatic SEO (dynamic pages)
- [ ] Analytics Integration
- [ ] Marketing Automation
- [ ] Subscription Management
- [ ] Referral Program
- [ ] Marketing Emails

#### Priority 4 (Nice to Have)
- [ ] Mobile App API compatibility
- [ ] Advanced reporting
- [ ] Inventory forecasting
- [ ] Affiliate management
- [ ] Multi-language support
- [ ] Advanced caching

## API Endpoints Reference

### Authentication
```
POST /api/auth/signup           - Register user
POST /api/auth/login            - Login user
GET  /api/auth/me               - Get current user
POST /api/auth/logout           - Logout
POST /api/auth/refresh           - Refresh token
POST /api/auth/forgot-password  - Forgot password
POST /api/auth/reset-password   - Reset password
```

### Products
```
GET  /api/products              - List products (with filtering)
GET  /api/products/:slug        - Get product details
GET  /api/products/best-sellers - Get best sellers
GET  /api/products/new-arrivals - Get new arrivals
POST /api/products/search       - Search products
```

### Orders
```
GET  /api/orders                - User's orders
POST /api/orders                - Create order
GET  /api/orders/:id            - Order details
PUT  /api/orders/:id            - Update order
```

### Users
```
GET  /api/users/profile         - User profile
PUT  /api/users/profile         - Update profile
GET  /api/users/addresses       - Get addresses
POST /api/users/addresses       - Add address
DELETE /api/users/addresses/:id - Delete address
```

### Admin
```
POST /api/admin/products        - Create product
PUT  /api/admin/products/:id    - Update product
DELETE /api/admin/products/:id  - Delete product
GET  /api/admin/dashboard       - Dashboard stats
GET  /api/admin/orders          - All orders
GET  /api/admin/users           - All users
```

## Development Workflow

### Adding a New Feature

1. **Plan & Design**
   - Create database schema if needed
   - Design API endpoints
   - Plan frontend components

2. **Backend Development**
   - Create/update models
   - Create routes
   - Create controllers/services
   - Test with Postman

3. **Frontend Development**
   - Create pages/components
   - Set up state management
   - Integrate API calls
   - Style with Tailwind

4. **Testing & Validation**
   - Test functionality
   - Test edge cases
   - Check responsive design
   - Performance optimization

### Code Structure Best Practices

**Naming Conventions**:
- Files: `kebab-case.ts`
- Components: `PascalCase.tsx`
- Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- CSS Classes: `kebab-case`

**Component Structure**:
```tsx
'use client'; // Add if using client-side features

import { useState } from 'react';
import { motion } from 'framer-motion';

interface ComponentProps {
  // Props definition
}

export default function ComponentName({}: ComponentProps) {
  // State
  // Effects
  // Handlers
  // Rendering
  return <div></div>;
}
```

## Security Checklist

- [ ] All passwords hashed with bcryptjs
- [ ] JWT tokens with expiration
- [ ] CORS properly configured
- [ ] Rate limiting on API endpoints
- [ ] Input validation on all endpoints
- [ ] XSS protection
- [ ] CSRF tokens for state-changing operations
- [ ] Helmet.js security headers
- [ ] Environment variables for secrets
- [ ] SQL injection prevention (using Mongoose)
- [ ] Regular security audits
- [ ] HTTPS enforced in production

## Performance Optimization

### Frontend
- [ ] Image optimization with Next.js Image
- [ ] Code splitting and lazy loading
- [ ] CSS optimization
- [ ] Font optimization
- [ ] SEO optimization
- [ ] Core Web Vitals targeting

### Backend
- [ ] Database query optimization
- [ ] Redis caching
- [ ] API response compression
- [ ] Connection pooling
- [ ] Rate limiting

## Deployment Checklist

### Before Deployment
- [ ] All tests pass
- [ ] No console errors
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] Security audit completed
- [ ] Performance optimized
- [ ] SEO metadata updated

### Vercel Deployment (Frontend)
```bash
npm install -g vercel
vercel login
vercel
```

### Azure/Render Deployment (Backend)
```bash
# Build Docker image
docker build -t heliolabs-backend .

# Push to registry
docker push your-registry/heliolabs-backend
```

## Troubleshooting

### Database Connection Issues
```bash
# Check MongoDB connection
mongosh mongodb://localhost:27017/heliolabs
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Next.js cache
rm -rf .next
npm run build
```

## Support & Resources

- **API Documentation**: /docs/API.md
- **Database Schema**: /docs/DATABASE.md
- **Deployment Guide**: /docs/DEPLOYMENT.md
- **Style Guide**: /docs/STYLE_GUIDE.md

## Next Steps

1. Set up environment variables
2. Start development servers
3. Begin with Priority 1 tasks
4. Test thoroughly before deployment
5. Set up CI/CD pipeline
6. Configure monitoring and alerts

Happy coding! 🚀
