# ShopHub API Documentation

## Base URL

```
http://localhost:3000/api
```

## Authentication

Most endpoints require authentication using JWT tokens.

### Getting a Token

**Login:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "65abc...",
      "name": "Test User",
      "email": "test@example.com",
      "isAdmin": false
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Using the Token

Add to request headers:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

Or use cookie:
```
Cookie: token=YOUR_TOKEN_HERE
```

## Demo Credentials

### Customer Account
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

### Admin Account
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

---

## API Endpoints

### Authentication

#### 1. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "65abc...",
      "name": "John Doe",
      "email": "john@example.com",
      "isAdmin": false
    },
    "token": "eyJhbGciOi..."
  }
}
```

#### 2. Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "65abc...",
      "name": "Test User",
      "email": "test@example.com",
      "isAdmin": false
    },
    "token": "eyJhbGciOi..."
  }
}
```

#### 3. Get Current User
```http
GET /api/auth/me
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "65abc...",
    "name": "Test User",
    "email": "test@example.com",
    "isAdmin": false,
    "phone": "1234567890",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    }
  }
}
```

---

### Products

#### 1. Get All Products
```http
GET /api/products
```

**Query Parameters:**
- `page` (number) - Page number (default: 1)
- `limit` (number) - Items per page (default: 20)
- `category` (string) - Filter by category slug
- `brand` (string) - Filter by brand slug
- `search` (string) - Search in name, description, SKU
- `sort` (string) - Sort option
  - `price_asc` - Price low to high
  - `price_desc` - Price high to low
  - `name_asc` - Name A-Z
  - `name_desc` - Name Z-A
  - `rating_desc` - Highest rated first
- `featured` (boolean) - Only featured products
- `inStock` (boolean) - Only in-stock products

**Example:**
```http
GET /api/products?category=electronics&sort=price_asc&limit=10
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 10,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": [
    {
      "_id": "65abc...",
      "name": "Wireless Bluetooth Headphones",
      "sku": "ELE-TEC-001",
      "description": "High-quality wireless headphones...",
      "price": 79.99,
      "originalPrice": 99.99,
      "category": {
        "_id": "65def...",
        "name": "Electronics",
        "slug": "electronics"
      },
      "brand": {
        "_id": "65ghi...",
        "name": "TechPro",
        "slug": "techpro"
      },
      "image": "https://via.placeholder.com/400x400/4F46E5/ffffff?text=...",
      "stock": 85,
      "inStock": true,
      "featured": true,
      "rating": 4.5,
      "reviews": 245,
      "createdAt": "2026-02-03T08:00:00.000Z"
    }
  ]
}
```

#### 2. Get Product by ID
```http
GET /api/products/:productId
```

**Example:**
```http
GET /api/products/65abc123def456789
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc...",
    "name": "Wireless Bluetooth Headphones",
    "sku": "ELE-TEC-001",
    "description": "High-quality wireless headphones with noise cancellation...",
    "price": 79.99,
    "originalPrice": 99.99,
    "category": {
      "_id": "65def...",
      "name": "Electronics",
      "slug": "electronics",
      "description": "Electronic devices and gadgets"
    },
    "brand": {
      "_id": "65ghi...",
      "name": "TechPro",
      "slug": "techpro",
      "description": "Premium electronics brand"
    },
    "image": "https://via.placeholder.com/400x400/4F46E5/ffffff?text=...",
    "stock": 85,
    "inStock": true,
    "featured": true,
    "rating": 4.5,
    "reviews": 245,
    "createdAt": "2026-02-03T08:00:00.000Z"
  },
  "relatedProducts": [
    {
      "_id": "65jkl...",
      "name": "Portable Bluetooth Speaker",
      "sku": "ELE-TEC-003",
      "price": 49.99,
      "image": "...",
      "category": { "name": "Electronics", "slug": "electronics" },
      "brand": { "name": "TechPro", "slug": "techpro" }
    }
  ]
}
```

#### 3. Get Product by SKU
```http
GET /api/products/sku/:sku
```

**Example:**
```http
GET /api/products/sku/ELE-TEC-001
```

**Response:** Same as Get Product by ID

---

### Categories

#### 1. Get All Categories
```http
GET /api/categories
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "65abc...",
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "slug": "electronics",
      "productCount": 10,
      "createdAt": "2026-02-03T08:00:00.000Z"
    },
    {
      "_id": "65def...",
      "name": "Clothing",
      "description": "Fashion and apparel",
      "slug": "clothing",
      "productCount": 10,
      "createdAt": "2026-02-03T08:00:00.000Z"
    }
  ]
}
```

#### 2. Get Category by Slug
```http
GET /api/categories/:slug
```

**Example:**
```http
GET /api/categories/electronics
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "category": {
      "_id": "65abc...",
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "slug": "electronics"
    },
    "products": [
      {
        "_id": "65ghi...",
        "name": "Wireless Headphones",
        "sku": "ELE-TEC-001",
        "price": 79.99,
        "image": "...",
        "category": { "name": "Electronics", "slug": "electronics" },
        "brand": { "name": "TechPro", "slug": "techpro" }
      }
    ],
    "productCount": 10
  }
}
```

---

### Brands

#### 1. Get All Brands
```http
GET /api/brands
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "65abc...",
      "name": "TechPro",
      "description": "Premium electronics brand",
      "slug": "techpro",
      "productCount": 10,
      "createdAt": "2026-02-03T08:00:00.000Z"
    }
  ]
}
```

#### 2. Get Brand by Slug
```http
GET /api/brands/:slug
```

**Example:**
```http
GET /api/brands/techpro
```

**Response:** Similar to category response

---

### Shopping Cart

**All cart endpoints require authentication**

#### 1. Get Cart
```http
GET /api/cart
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "_id": "65abc...",
        "product": {
          "_id": "65def...",
          "name": "Wireless Headphones",
          "sku": "ELE-TEC-001",
          "price": 79.99,
          "image": "...",
          "category": { "name": "Electronics", "slug": "electronics" },
          "brand": { "name": "TechPro", "slug": "techpro" },
          "stock": 85,
          "inStock": true
        },
        "quantity": 2
      }
    ],
    "total": "159.98",
    "itemCount": 1
  }
}
```

#### 2. Add to Cart
```http
POST /api/cart/add
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "productId": "65abc123def456789",
  "quantity": 2
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product added to cart",
  "data": {
    "items": [...],
    "total": "159.98",
    "itemCount": 1
  }
}
```

#### 3. Update Cart Item
```http
PUT /api/cart/update/:productId
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "quantity": 5
}
```

#### 4. Remove from Cart
```http
DELETE /api/cart/remove/:productId
Authorization: Bearer YOUR_TOKEN
```

#### 5. Clear Cart
```http
DELETE /api/cart/clear
Authorization: Bearer YOUR_TOKEN
```

---

### Orders

**All order endpoints require authentication**

#### 1. Get All Orders
```http
GET /api/orders
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65abc...",
      "user": "65def...",
      "items": [
        {
          "product": {
            "_id": "65ghi...",
            "name": "Wireless Headphones",
            "sku": "ELE-TEC-001",
            "price": 79.99,
            "image": "..."
          },
          "name": "Wireless Headphones",
          "price": 79.99,
          "quantity": 2
        }
      ],
      "totalAmount": 159.98,
      "shippingAddress": {
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001",
        "country": "USA"
      },
      "paymentMethod": "cash_on_delivery",
      "status": "pending",
      "createdAt": "2026-02-03T10:30:00.000Z"
    }
  ]
}
```

#### 2. Get Order by ID
```http
GET /api/orders/:orderId
Authorization: Bearer YOUR_TOKEN
```

#### 3. Create Order
```http
POST /api/orders
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "credit_card"
}
```

**Note:** Order is created from current cart items.

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "65abc...",
    "items": [...],
    "totalAmount": 159.98,
    "status": "pending"
  }
}
```

---

### Search

#### Search Products
```http
GET /api/search?q=headphones&limit=10
```

**Query Parameters:**
- `q` (string, required) - Search query
- `limit` (number) - Max results (default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "query": "headphones",
  "count": 3,
  "data": [
    {
      "_id": "65abc...",
      "name": "Wireless Bluetooth Headphones",
      "sku": "ELE-TEC-001",
      "price": 79.99,
      "image": "...",
      "category": { "name": "Electronics", "slug": "electronics" },
      "brand": { "name": "TechPro", "slug": "techpro" }
    }
  ]
}
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional success message"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (dev mode only)"
}
```

## HTTP Status Codes

- `200 OK` - Success
- `201 Created` - Resource created
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - Not authorized
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## Complete API Reference

### Products

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | No | Get all products with filters |
| GET | `/api/products/:id` | No | Get product by ID |
| GET | `/api/products/sku/:sku` | No | Get product by SKU |

**Filters Available:**
- `category` - Category slug (e.g., electronics)
- `brand` - Brand slug (e.g., techpro)
- `search` - Search term
- `sort` - Sort option (price_asc, price_desc, name_asc, name_desc, rating_desc)
- `featured` - true/false
- `inStock` - true/false
- `page` - Page number
- `limit` - Items per page

### Categories

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/categories` | No | Get all categories |
| GET | `/api/categories/:slug` | No | Get category with products |

### Brands

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/brands` | No | Get all brands |
| GET | `/api/brands/:slug` | No | Get brand with products |

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login user |
| GET | `/api/auth/me` | Yes | Get current user |

### Cart

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/cart` | Yes | Get user's cart |
| POST | `/api/cart/add` | Yes | Add item to cart |
| PUT | `/api/cart/update/:productId` | Yes | Update item quantity |
| DELETE | `/api/cart/remove/:productId` | Yes | Remove item |
| DELETE | `/api/cart/clear` | Yes | Clear cart |

### Orders

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/orders` | Yes | Get user's orders |
| GET | `/api/orders/:id` | Yes | Get single order |
| POST | `/api/orders` | Yes | Create order from cart |

### Search

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/search?q=query` | No | Search products |

---

## Example Use Cases

### 1. Browse Electronics Products
```http
GET /api/products?category=electronics&sort=price_asc&limit=10
```

### 2. Search for Headphones
```http
GET /api/search?q=headphones
```

### 3. Get Product Details
```http
GET /api/products/65abc123def456789
```

### 4. Add to Cart (Requires Login)
```http
POST /api/cart/add
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "productId": "65abc123def456789",
  "quantity": 2
}
```

### 5. View Cart
```http
GET /api/cart
Authorization: Bearer YOUR_TOKEN
```

### 6. Create Order
```http
POST /api/orders
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "cash_on_delivery"
}
```

---

## Postman Setup

### Import Collection

1. **Download:** `ShopHub_API.postman_collection.json`
2. **Open Postman**
3. **Import** → Upload file
4. **Collection imported!**

### Set Variables

The collection includes variables:
- `baseUrl` - Default: `http://localhost:3000/api`
- `token` - Auto-set after login

### Quick Start

1. **Import collection**
2. **Run:** `Login User` request
3. **Token auto-saved** to collection variable
4. **All authenticated requests** now work!

### Test Flow

```
1. Auth → Login User (token auto-saved)
2. Products → Get All Products
3. Products → Get Product by ID (copy ID from response)
4. Cart → Add to Cart (use product ID)
5. Cart → Get Cart
6. Orders → Create Order
7. Orders → Get All Orders
```

---

## Rate Limiting

Currently no rate limiting. For production:
- Add rate limiting middleware
- Limit: 100 requests per 15 minutes
- Use `express-rate-limit` package

## CORS

Currently CORS is not configured. For production:
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'https://yourfrontend.com'
}));
```

## Error Handling

All endpoints return consistent error format:

```json
{
  "success": false,
  "message": "Human-readable error",
  "error": "Technical details"
}
```

Common errors:
- Missing required fields
- Invalid credentials
- Not found
- Unauthorized access
- Server errors

---

## Testing with cURL

### Get Products
```bash
curl http://localhost:3000/api/products
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Cart (with token)
```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Add to Cart
```bash
curl -X POST http://localhost:3000/api/cart/add \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productId":"PRODUCT_ID","quantity":2}'
```

---

## Data Models

### Product
```json
{
  "name": "string",
  "sku": "string (unique, uppercase)",
  "description": "string",
  "price": "number",
  "originalPrice": "number (optional)",
  "category": "ObjectId (ref: Category)",
  "brand": "ObjectId (ref: Brand)",
  "image": "string (URL or path)",
  "stock": "number",
  "inStock": "boolean",
  "featured": "boolean",
  "rating": "number (0-5)",
  "reviews": "number"
}
```

### Category
```json
{
  "name": "string (unique)",
  "description": "string",
  "slug": "string (unique, lowercase)"
}
```

### Brand
```json
{
  "name": "string (unique)",
  "description": "string",
  "slug": "string (unique, lowercase)"
}
```

### Cart
```json
{
  "user": "ObjectId (ref: User)",
  "items": [
    {
      "product": "ObjectId (ref: Product)",
      "quantity": "number (min: 1)"
    }
  ]
}
```

### Order
```json
{
  "user": "ObjectId (ref: User)",
  "items": [
    {
      "product": "ObjectId",
      "name": "string",
      "price": "number",
      "quantity": "number"
    }
  ],
  "totalAmount": "number",
  "shippingAddress": {
    "street": "string",
    "city": "string",
    "state": "string",
    "zipCode": "string",
    "country": "string"
  },
  "paymentMethod": "string (credit_card, debit_card, paypal, cash_on_delivery)",
  "status": "string (pending, processing, shipped, delivered, cancelled)"
}
```

---

## Next Steps

1. **Import Postman collection**
2. **Test endpoints**
3. **Build frontend** (React, Vue, etc.)
4. **Add API authentication middleware**
5. **Implement rate limiting**
6. **Add API versioning** (/api/v1/)
7. **Document with Swagger/OpenAPI**

---

## Support

For issues or questions:
- Check TROUBLESHOOTING.md
- Review this documentation
- Test with Postman collection
- Check server console logs

**Your REST API is ready to use!** 🚀
