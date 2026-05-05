# Database Schema Documentation

## Collections Overview

### Users Collection

```javascript
{
  _id: ObjectId,
  email: String (unique, lowercase),
  password: String (hashed),
  firstName: String,
  lastName: String,
  phone: String,
  profileImage: String (URL),
  addresses: [
    {
      fullName: String,
      email: String,
      phone: String,
      addressLine1: String,
      addressLine2: String,
      city: String,
      state: String,
      pinCode: String,
      country: String,
      isDefault: Boolean,
      type: String (enum: 'shipping', 'billing')
    }
  ],
  savedCards: [
    {
      cardNumber: String (last 4 only),
      cardHolder: String,
      expiryMonth: Number,
      expiryYear: Number,
      isDefault: Boolean
    }
  ],
  wishlist: [ObjectId], // References to Product
  referralCode: String (unique),
  referredBy: String,
  role: String (enum: 'customer', 'admin', 'subadmin', 'support'),
  isVerified: Boolean,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection

```javascript
{
  _id: ObjectId,
  name: String (required, indexed),
  slug: String (required, unique),
  description: String,
  shortDescription: String,
  category: String (indexed),
  subcategory: String,
  price: Number,
  originalPrice: Number,
  discount: Number (0-100),
  images: [String],
  thumbnail: String,
  ingredients: [
    {
      name: String,
      percentage: Number,
      benefit: String
    }
  ],
  howToUse: String,
  benefits: [String],
  skinType: [String],
  skinConcern: [String],
  spfLevel: Number,
  rating: Number (0-5),
  reviewCount: Number,
  stock: Number,
  isBestSeller: Boolean (indexed),
  isNew: Boolean (indexed),
  isOnOffer: Boolean (indexed),
  clinicalBadges: [String],
  doctorRecommended: Boolean,
  relatedProducts: [ObjectId],
  seoTitle: String,
  seoDescription: String,
  seoKeywords: [String],
  createdAt: Date,
  updatedAt: Date
}

// Indexes:
// - name, description (text)
// - slug (unique)
// - category
// - isBestSeller, isNew, isOnOffer
```

### Orders Collection

```javascript
{
  _id: ObjectId,
  orderNumber: String (unique),
  userId: ObjectId (reference to User),
  items: [
    {
      productId: ObjectId,
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  totalAmount: Number,
  subtotal: Number,
  tax: Number,
  shipping: Number,
  discount: Number,
  paymentMethod: String (enum: 'razorpay', 'cod', 'upi'),
  paymentStatus: String (enum: 'pending', 'completed', 'failed', 'refunded'),
  orderStatus: String (enum: 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'),
  shippingAddress: {
    fullName: String,
    email: String,
    phone: String,
    addressLine1: String,
    addressLine2: String,
    city: String,
    state: String,
    pinCode: String,
    country: String
  },
  billingAddress: { ... },
  couponCode: String,
  trackingNumber: String,
  notes: String,
  razorpayOrderId: String,
  razorpayPaymentId: String,
  deliveredAt: Date,
  createdAt: Date,
  updatedAt: Date
}

// Indexes:
// - orderNumber (unique)
// - userId
// - paymentStatus, orderStatus
```

### Reviews Collection

```javascript
{
  _id: ObjectId,
  productId: ObjectId (indexed),
  userId: ObjectId,
  userName: String,
  userImage: String,
  rating: Number (1-5),
  title: String,
  comment: String,
  images: [String],
  helpful: Number (count),
  verified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Categories Collection

```javascript
{
  _id: ObjectId,
  name: String (unique),
  slug: String (unique),
  description: String,
  image: String,
  icon: String,
  parentCategory: ObjectId,
  subcategories: [ObjectId],
  featured: Boolean (indexed),
  createdAt: Date,
  updatedAt: Date
}
```

### Coupons Collection

```javascript
{
  _id: ObjectId,
  code: String (unique, uppercase),
  description: String,
  discountType: String (enum: 'percentage', 'fixed'),
  discountValue: Number,
  minOrderAmount: Number,
  maxDiscount: Number,
  maxUses: Number,
  currentUses: Number,
  expiryDate: Date,
  isActive: Boolean (indexed),
  applicableProducts: [ObjectId],
  applicableCategories: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Banners Collection

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  image: String,
  mobileImage: String,
  link: String,
  position: Number,
  isActive: Boolean (indexed),
  type: String (enum: 'hero', 'featured', 'offer'),
  startDate: Date,
  endDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### BlogPosts Collection

```javascript
{
  _id: ObjectId,
  title: String (indexed),
  slug: String (unique),
  content: String,
  excerpt: String,
  featuredImage: String,
  category: String (indexed),
  tags: [String],
  author: {
    name: String,
    image: String
  },
  seoTitle: String,
  seoDescription: String,
  seoKeywords: [String],
  readTime: Number,
  isPublished: Boolean (indexed),
  publishedAt: Date,
  createdAt: Date,
  updatedAt: Date
}

// Indexes:
// - title, content, excerpt (text)
// - slug (unique)
// - isPublished
```

## Index Strategy

### Performance Indexes
```javascript
// High-traffic queries
db.products.createIndex({ category: 1, createdAt: -1 })
db.products.createIndex({ rating: -1, reviewCount: -1 })
db.orders.createIndex({ userId: 1, createdAt: -1 })
db.blogposts.createIndex({ isPublished: 1, publishedAt: -1 })

// Text search
db.products.createIndex({ name: 'text', description: 'text' })
db.blogposts.createIndex({ title: 'text', content: 'text', excerpt: 'text' })

// Unique constraints
db.users.createIndex({ email: 1 }, { unique: true })
db.products.createIndex({ slug: 1 }, { unique: true })
db.coupons.createIndex({ code: 1 }, { unique: true })
```

## Aggregation Pipelines

### Dashboard Statistics
```javascript
// Total revenue by month
db.orders.aggregate([
  { $match: { paymentStatus: 'completed' } },
  { $group: {
    _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
    revenue: { $sum: '$totalAmount' },
    orderCount: { $sum: 1 }
  }},
  { $sort: { _id: -1 } }
])

// Top selling products
db.orders.aggregate([
  { $unwind: '$items' },
  { $group: {
    _id: '$items.productId',
    totalSold: { $sum: '$items.quantity' },
    revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
  }},
  { $sort: { totalSold: -1 } },
  { $limit: 10 },
  { $lookup: {
    from: 'products',
    localField: '_id',
    foreignField: '_id',
    as: 'productDetails'
  }}
])
```

## Backup Strategy

```bash
# Backup
mongodump --uri "mongodb://localhost:27017/heliolabs" --out ./backup

# Restore
mongorestore --uri "mongodb://localhost:27017/heliolabs" ./backup/heliolabs
```

## Data Integrity

- Always use transactions for multi-document updates (orders with inventory)
- Maintain referential integrity with proper foreign key relationships
- Regular backups (daily for production)
- Archive old orders after 2 years
- Cleanup soft-deleted data quarterly
