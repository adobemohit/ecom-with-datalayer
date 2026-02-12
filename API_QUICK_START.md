# API Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Step 1: Start Server

```bash
# Make sure MongoDB is running
brew services start mongodb-community

# Seed database (if not done)
npm run seed

# Start server
npm run dev
```

### Step 2: Test API

**Base URL:** `http://localhost:3000/api`

## 🎯 Quick Tests

### Test 1: Get All Products (No Auth Required)

```bash
curl http://localhost:3000/api/products
```

**Or in browser:**
```
http://localhost:3000/api/products
```

**Expected:** JSON with 50 products

### Test 2: Login & Get Token

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Expected:** JSON with token

**Copy the token** from response!

### Test 3: Get Cart (Requires Token)

```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected:** Cart data (empty at first)

## 📦 Demo Credentials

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

## 📝 Postman Setup (Recommended)

### Import Collection

1. **Open Postman**
2. **Import** → **File** → Select `ShopHub_API.postman_collection.json`
3. **Collection imported!**

### Auto-Login

1. Open collection
2. Go to **Authentication** folder
3. Run **"Login User"** request
4. **Token auto-saved!**
5. All other requests now work

### Test Flow

```
Authentication/
├── Login User ← Run this first (saves token)
├── Register User
└── Get Current User

Products/
├── Get All Products
├── Get Products by Category
├── Search Products
└── Get Product by ID

Cart/
├── Get Cart
├── Add to Cart
└── Update Cart

Orders/
├── Create Order
└── Get All Orders
```

## 🔗 API Endpoints

### Public (No Auth)
- `GET /api/products` - All products
- `GET /api/products/:id` - Single product
- `GET /api/products/sku/:sku` - Product by SKU
- `GET /api/categories` - All categories
- `GET /api/brands` - All brands
- `GET /api/search?q=query` - Search

### Protected (Requires Auth)
- `GET /api/cart` - View cart
- `POST /api/cart/add` - Add to cart
- `GET /api/orders` - View orders
- `POST /api/orders` - Create order
- `GET /api/auth/me` - Current user

## 💡 Common Queries

### Get Electronics Products
```
GET /api/products?category=electronics
```

### Get Featured Products Only
```
GET /api/products?featured=true
```

### Sort by Price (Low to High)
```
GET /api/products?sort=price_asc
```

### Get In-Stock Products
```
GET /api/products?inStock=true
```

### Combine Filters
```
GET /api/products?category=electronics&sort=price_asc&featured=true
```

## 🧪 Test with Browser

Open these URLs in your browser:

**All Products:**
```
http://localhost:3000/api/products
```

**Categories:**
```
http://localhost:3000/api/categories
```

**Search:**
```
http://localhost:3000/api/search?q=headphones
```

**Electronics:**
```
http://localhost:3000/api/products?category=electronics
```

## 📊 Response Examples

### Product Response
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
      "name": "Wireless Headphones",
      "sku": "ELE-TEC-001",
      "price": 79.99,
      "originalPrice": 99.99,
      "category": {
        "name": "Electronics",
        "slug": "electronics"
      },
      "brand": {
        "name": "TechPro",
        "slug": "techpro"
      },
      "image": "...",
      "stock": 85,
      "inStock": true,
      "featured": true,
      "rating": 4.5,
      "reviews": 245
    }
  ]
}
```

### Cart Response
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "product": {
          "name": "Wireless Headphones",
          "sku": "ELE-TEC-001",
          "price": 79.99
        },
        "quantity": 2
      }
    ],
    "total": "159.98",
    "itemCount": 1
  }
}
```

## 🛠️ Building Frontend

Use the API with any frontend:

**React Example:**
```javascript
// Get products
fetch('http://localhost:3000/api/products')
  .then(res => res.json())
  .then(data => console.log(data.data));

// Login
fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'password123'
  })
})
  .then(res => res.json())
  .then(data => {
    const token = data.data.token;
    localStorage.setItem('token', token);
  });

// Add to cart (with token)
const token = localStorage.getItem('token');
fetch('http://localhost:3000/api/cart/add', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    productId: '65abc123...',
    quantity: 1
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

## 📚 Full Documentation

See **API_DOCUMENTATION.md** for:
- Complete endpoint reference
- Request/response examples
- Error handling
- Data models
- Authentication details

---

## ✅ Testing Checklist

- [ ] Server running on port 3000
- [ ] MongoDB connected
- [ ] Database seeded
- [ ] `/api/products` returns data
- [ ] Login returns token
- [ ] Cart endpoints work with token
- [ ] Search returns results
- [ ] Categories endpoint works
- [ ] Postman collection imported

**Your REST API is fully functional!** 🎉
