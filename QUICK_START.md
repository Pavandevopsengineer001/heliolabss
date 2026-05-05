# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### Step 1: Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### Step 2: Configure Environment

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_RAZORPAY_KEY=test_key
```

**Backend** (`backend/.env`):
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/heliolabs
JWT_SECRET=your-super-secret-key
```

### Step 3: Start Services

**Terminal 1 - Frontend**:
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 - Backend**:
```bash
cd backend
npm run dev
# Runs on http://localhost:3001
```

### Step 4: Access the Application

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health

## 📁 Project Structure

```
heliolabss/
├── frontend/              # Next.js application
│   ├── src/
│   │   ├── app/          # Pages and routes
│   │   ├── components/   # React components
│   │   ├── store/        # Zustand stores
│   │   ├── services/     # API clients
│   │   ├── types/        # TypeScript definitions
│   │   ├── utils/        # Helper functions
│   │   └── styles/       # Global styles
│   ├── public/           # Static files
│   └── package.json
│
├── backend/               # Express.js API
│   ├── src/
│   │   ├── config/       # Configuration
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # API endpoints
│   │   ├── middleware/   # Express middleware
│   │   ├── controllers/  # Route handlers
│   │   ├── services/     # Business logic
│   │   ├── utils/        # Helper functions
│   │   └── index.ts      # Server entry
│   └── package.json
│
├── docs/                  # Documentation
├── docker-compose.yml     # Docker setup
└── README.md             # Project overview
```

## 🔥 Core Features

### Frontend
- ✅ Responsive design (mobile-first)
- ✅ Product catalog with filters
- ✅ Shopping cart
- ✅ User authentication
- ✅ Beautiful animations
- ✅ SEO optimized

### Backend
- ✅ REST API
- ✅ JWT authentication
- ✅ Database models
- ✅ Error handling
- ✅ Rate limiting
- ✅ Security headers

## 📚 Key Pages

| Page | Path | Status |
|------|------|--------|
| Homepage | `/` | ✅ Done |
| Shop | `/shop` | ✅ Done |
| About | `/about` | ✅ Done |
| FAQ | `/faq` | ✅ Done |
| Contact | `/contact` | ✅ Done |
| Login | `/login` | ✅ Done |
| Signup | `/signup` | ✅ Done |
| Privacy | `/privacy` | ✅ Done |
| Terms | `/terms` | ✅ Done |
| Product Details | `/product/[slug]` | 🔄 Pending |
| Admin Dashboard | `/admin/*` | 🔄 Pending |

## 🔑 Key API Endpoints

```bash
# Health check
curl http://localhost:3001/api/health

# List products
curl http://localhost:3001/api/products

# Search products
curl http://localhost:3001/api/products?search=sunscreen

# Signup
curl -X POST http://localhost:3001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Pass123!","firstName":"John","lastName":"Doe"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Pass123!"}'
```

## 🛠️ Development Commands

```bash
# Frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Run production build
npm run lint     # Run linter

# Backend
npm run dev      # Start dev server with auto-reload
npm run build    # Compile TypeScript
npm run start    # Run compiled server
npm run lint     # Run linter
```

## 🐳 Docker Setup

```bash
# Start all services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## 🧪 Testing

### API Testing with curl
```bash
# Get products with filters
curl "http://localhost:3001/api/products?category=sunscreen&limit=10"

# Get product by slug
curl http://localhost:3001/api/products/premium-spf50-sunscreen

# Get best sellers
curl http://localhost:3001/api/products/best-sellers
```

### Using Postman
1. Import the API collection from `/docs/postman.json` (to be created)
2. Configure environment variables
3. Run requests

## 📖 Documentation

- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)
- [Implementation Guide](./IMPLEMENTATION_GUIDE.md)
- [Development Guide](./docs/DEVELOPMENT.md)

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongosh mongodb://localhost:27017

# If not running, start MongoDB
# macOS: brew services start mongodb-community
# Windows: net start MongoDB
# Linux: sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### Clear Cache and Reinstall
```bash
# Frontend
cd frontend
rm -rf node_modules .next
npm install

# Backend
cd ../backend
rm -rf node_modules dist
npm install
```

## 📝 Next Steps

1. ✅ Set up environment
2. ✅ Start dev servers
3. ⏳ Complete Product Details page
4. ⏳ Implement Checkout flow
5. ⏳ Add Payment integration
6. ⏳ Build Admin Dashboard
7. ⏳ Deploy to production

## 💡 Tips

- Use TypeScript for type safety
- Follow the existing code patterns
- Test API endpoints before using in frontend
- Keep secrets in .env files
- Use Zustand for global state
- Optimize images with Next.js Image component

## 🎨 Design System

- **Primary Color**: #FF6A00
- **Secondary Color**: #111111
- **Font Family**: Poppins
- **Spacing**: 4px, 8px, 12px, 16px, 20px, 24px...
- **Border Radius**: 4px, 8px, 12px, 16px, 24px

## 📞 Support

For issues or questions:
- 📧 Email: support@heliolabs.com
- 📱 Phone: +91-XXXXXXXXXX
- 💬 Visit docs/

## 🚀 Ready to Build?

You now have a complete foundation. Start building amazing features!

Happy coding! 🎉
