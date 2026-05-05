# API Documentation

## Base URL
```
http://localhost:3001/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer {token}
```

---

## Auth Endpoints

### Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210"
}

Response:
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "token": "eyJhbGc...",
    "user": {
      "id": "...",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "customer"
    }
  },
  "statusCode": 201
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGc...",
    "user": { ... }
  },
  "statusCode": 200
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}

Response:
{
  "success": true,
  "message": "User retrieved",
  "data": {
    "id": "...",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "9876543210",
    "role": "customer",
    "addresses": [],
    "wishlist": []
  },
  "statusCode": 200
}
```

---

## Product Endpoints

### List Products
```http
GET /products?page=1&limit=12&category=sunscreen&skinType=oily&sort=-createdAt&search=spf

Query Parameters:
- page (default: 1)
- limit (default: 12, max: 100)
- category (string)
- skinType (comma-separated)
- skinConcern (comma-separated)
- minPrice (number)
- maxPrice (number)
- rating (number, 1-5)
- isBestSeller (boolean)
- isNew (boolean)
- isOnOffer (boolean)
- spfLevel (number)
- sort (default: -createdAt)
- search (text search)

Response:
{
  "success": true,
  "message": "Products retrieved",
  "data": {
    "data": [{ product objects }],
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 50,
      "pages": 5
    }
  },
  "statusCode": 200
}
```

### Get Product Details
```http
GET /products/premium-spf50-sunscreen

Response:
{
  "success": true,
  "message": "Product retrieved",
  "data": {
    "_id": "...",
    "name": "Premium SPF 50+ Sunscreen",
    "slug": "premium-spf50-sunscreen",
    "description": "...",
    "price": 999,
    "originalPrice": 1299,
    "discount": 23,
    "images": ["..."],
    "rating": 4.8,
    "reviewCount": 245,
    "stock": 50,
    "isBestSeller": true,
    "ingredients": [...],
    "benefits": [...],
    "skinType": ["All"],
    "skinConcern": ["Sun protection"],
    "relatedProducts": [...]
  },
  "statusCode": 200
}
```

### Get Best Sellers
```http
GET /products/best-sellers?limit=8

Response:
{
  "success": true,
  "message": "Best sellers retrieved",
  "data": [{ product objects }],
  "statusCode": 200
}
```

### Get New Arrivals
```http
GET /products/new-arrivals?limit=8

Response:
{
  "success": true,
  "message": "New arrivals retrieved",
  "data": [{ product objects }],
  "statusCode": 200
}
```

---

## Error Response Format

```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error (development only)",
  "statusCode": 400
}
```

### Common Error Codes
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict
- 422: Unprocessable Entity
- 429: Too Many Requests
- 500: Internal Server Error

---

## Rate Limiting
- Window: 15 minutes
- Limit: 100 requests per window
- Header: `X-RateLimit-Remaining`

---

## Pagination Best Practices

```http
# Get next page
GET /products?page=2&limit=12

# Get with custom limit
GET /products?page=1&limit=20

# Sort by different fields
GET /products?sort=price           # Ascending
GET /products?sort=-price          # Descending
GET /products?sort=rating
GET /products?sort=-createdAt
```

---

## Search Examples

```http
# Search sunscreen
GET /products?search=sunscreen

# Filter by category and price
GET /products?category=sunscreen&minPrice=500&maxPrice=2000

# Get products for oily skin
GET /products?skinType=oily

# Multiple concerns
GET /products?skinConcern=acne,sensitivity

# Best sellers with new arrivals
GET /products?isBestSeller=true&isNew=true
```

---

## Integration Examples

### JavaScript/Fetch
```javascript
const response = await fetch('http://localhost:3001/api/products?category=sunscreen', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
const data = await response.json();
```

### Axios
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

const products = await api.get('/products', {
  params: {
    category: 'sunscreen',
    limit: 12
  }
});
```

---

## Webhook Events (Coming Soon)

- order.created
- order.confirmed
- order.shipped
- order.delivered
- payment.completed
- payment.failed
- product.created
- product.updated

---

## Rate Limit Headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```

---

## Support

For API issues, contact: support@heliolabs.com
