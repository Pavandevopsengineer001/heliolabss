# HelioLabs - Premium eCommerce Platform

A production-ready D2C eCommerce platform for HelioLabs, a premium skincare brand focused on sun care and skin care products.

## Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript** for type safety
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Zustand** for state management
- **Axios** for API calls
- **React Hot Toast** for notifications

### Backend
- **Node.js** + **Express.js**
- **MongoDB** with Mongoose ODM
- **JWT** authentication
- **Razorpay** payment integration
- **Redis** for caching (optional)
- **Docker** for containerization

### Infrastructure
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Azure App Service / Render
- **Database**: MongoDB Atlas
- **Storage**: Cloudinary
- **Analytics**: Google Analytics, Meta Pixel
- **Monitoring**: Sentry, DataDog (optional)

## Features

### Public Features
- 🏪 Product catalog with advanced filtering
- 🛒 Shopping cart with persistent storage
- 💳 Multiple payment options (Razorpay, COD)
- 👤 User authentication (Email, Phone)
- 📝 Blog system with SEO optimization
- ⭐ Product reviews and ratings
- ❤️ Wishlist functionality
- 🔍 Advanced search with Algolia-ready architecture
- 📱 Mobile-first responsive design
- ⚡ Fast performance (Lighthouse 90+)

### Customer Features
- Order history and tracking
- Multiple delivery addresses
- Saved payment methods
- Returns and refunds
- Referral program
- Loyalty points (ready)
- Subscription management

### Admin Features
- Dashboard with analytics
- Product management
- Inventory management
- Order management
- User management
- Coupon and offers management
- Banner management
- Blog management
- Email campaigns
- Support tickets
- Tax and sales reports

### SEO Features
- Programmatic SEO for dynamic pages
- Dynamic meta tags
- Schema.org markup (Product, Article, Organization)
- Sitemap generation
- Robots.txt
- Canonical tags
- Internal linking strategy
- Core Web Vitals optimization

## Project Structure

```
heliolabss/
├── frontend/                 # Next.js App
│   ├── src/
│   │   ├── app/             # Next.js App Router pages
│   │   ├── components/      # React components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API services
│   │   ├── store/           # Zustand stores
│   │   ├── styles/          # Global styles
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   ├── public/              # Static assets
│   ├── .env.example         # Environment template
│   ├── next.config.js       # Next.js config
│   ├── tailwind.config.ts   # Tailwind config
│   └── tsconfig.json        # TypeScript config
│
├── backend/                  # Express.js API
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   └── index.ts         # Express app entry
│   ├── .env.example         # Environment template
│   ├── tsconfig.json        # TypeScript config
│   └── package.json         # Dependencies
│
├── docs/                     # Documentation
└── docker-compose.yml       # Docker Compose config
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB 5+
- Redis (optional, for caching)
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

API runs on `http://localhost:3001`

### Environment Variables

**Frontend** (`.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_RAZORPAY_KEY=your_key
NEXT_PUBLIC_GA_ID=your_ga_id
```

**Backend** (`.env`):
```
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/heliolabs
JWT_SECRET=your_secret
RAZORPAY_KEY_ID=your_key
```

## API Documentation

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Current user info

### Products
- `GET /api/products` - List products
- `GET /api/products/:slug` - Get product details
- `GET /api/products/best-sellers` - Best sellers

### Orders
- `GET /api/orders` - User orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Order details

### Admin
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product

## Deployment

### Frontend (Vercel)
```bash
npm run build
npm run start
```

### Backend (Docker)
```bash
docker-compose up -d
```

## Performance

- ⚡ Lighthouse Score: 90+
- 🚀 API Response Time: <100ms
- 📊 Core Web Vitals: All Green
- 🔄 Cache Strategy: ISR + SSG

## Security

- 🔐 HTTPS only
- 🛡️ Helmet.js for headers
- 🔑 JWT tokens
- 🚫 Rate limiting
- ✅ CORS configured
- 🎯 Input validation
- 📝 Audit logging

## Contributing

Follow the established code structure and naming conventions. Submit PRs for any changes.

## License

ISC

## Support

📧 support@heliolabs.com
📱 +91-XXXXXXXXXX
🌐 www.heliolabs.com
