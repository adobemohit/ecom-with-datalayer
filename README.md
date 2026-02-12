# 🛍️ ShopHub E-Commerce Platform

A complete, production-ready e-commerce website with admin panel, REST API, and analytics tracking.

**Built with:** Node.js, Express, MongoDB, EJS Templates

![Status](https://img.shields.io/badge/status-ready-success)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![MongoDB](https://img.shields.io/badge/database-MongoDB-green)

## Features

- **Complete Website** - Home, Shop, About, Contact, 404 pages
- **Modern UI/UX** - Hero sections, testimonials, features, CTAs
- User Authentication (Register/Login)
- Admin Panel with Full Product Management
- Product Catalog with Categories and Brands
- **Image Upload** - Upload product images from computer or use URLs
- **SKU Management** - Unique product identifiers
- **Analytics & Data Layer** - GA4/GTM ready with complete e-commerce tracking
- Shopping Cart
- Checkout Process
- 50+ Dummy Products with color-coded placeholders
- 5 Categories
- 5 Brands
- **Fully Responsive** - Mobile, tablet, desktop optimized
- **Reusable Components** - Navbar and Footer partials

## Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB installed and running

**Don't have MongoDB?** See [SETUP.md](SETUP.md) for detailed installation instructions.

### ⚡ Quick Start (3 Steps)

```bash
# 1. Start MongoDB
brew services start mongodb-community

# 2. Seed database (creates 50 products + demo users)
npm run seed

# 3. Start server
npm run dev
```

**Then open:** http://localhost:3000

> **See [COMPLETE_SETUP_README.md](COMPLETE_SETUP_README.md) for detailed setup with all demo credentials and testing guides**

## 🌐 All Pages

- **Homepage:** `/` - Hero, categories, featured products
- **Shop:** `/shop` - All products with filters
- **Product Detail:** `/product/:id` - Full product info
- **About:** `/about` - Company information
- **Contact:** `/contact` - Contact form & info
- **Cart:** `/cart` - Shopping cart (login required)
- **Checkout:** `/checkout` - Order checkout (login required)
- **Orders:** `/orders` - Order history (login required)
- **Admin Panel:** `/admin` - Product management (admin only)

### 🔐 Demo Credentials

After running `npm run seed`, use these accounts:

#### Customer Account
```
Email: test@example.com
Password: password123
```
**Access:** Browse, shop, checkout, view orders

#### Admin Account
```
Email: admin@example.com
Password: admin123
```
**Access:** Everything + Admin Panel at http://localhost:3000/admin

#### For API Testing
Use the same credentials with the `/api/auth/login` endpoint to get JWT tokens.

## 🔌 REST API

Complete RESTful API with 15+ endpoints for building mobile apps or SPAs!

**Base URL:** `http://localhost:3000/api`

### Quick API Tests:

**Get all products (no auth):**
```bash
curl http://localhost:3000/api/products
```
Or browser: http://localhost:3000/api/products

**Login & get token:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Available Endpoints:
- `GET /api/products` - All products (filters, search, pagination)
- `GET /api/products/:id` - Single product with related items
- `GET /api/products/sku/:sku` - Get by SKU code
- `GET /api/categories` - All categories with counts
- `GET /api/brands` - All brands with counts
- `GET /api/cart` - View cart (auth required)
- `POST /api/cart/add` - Add to cart (auth required)
- `PUT /api/cart/update/:id` - Update quantity (auth required)
- `DELETE /api/cart/remove/:id` - Remove item (auth required)
- `GET /api/orders` - Get user orders (auth required)
- `POST /api/orders` - Create order (auth required)
- `GET /api/search?q=query` - Search products
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user (auth required)

### 📦 Postman Collection

**Import:** `ShopHub_API.postman_collection.json`

Features:
- ✅ 20+ pre-configured requests
- ✅ Auto-token management (login once, use everywhere)
- ✅ Example request bodies
- ✅ Organized in folders
- ✅ Collection variables

**How to Use:**
1. Import collection in Postman
2. Run "Login User" request (in Authentication folder)
3. Token auto-saved
4. All protected endpoints now work!

## 📚 Documentation

### 🌟 Start Here
- **[COMPLETE_SETUP_README.md](COMPLETE_SETUP_README.md)** ⭐ **All demo credentials, URLs, and complete testing guide**
- **[QUICK_START.md](QUICK_START.md)** - Setup in 3 steps
- **[FINAL_SUMMARY.md](FINAL_SUMMARY.md)** - Complete project summary

### Website
- **[NEW_PAGES_GUIDE.md](NEW_PAGES_GUIDE.md)** - All 16+ pages explained
- **[COMPLETE_SITE_MAP.md](COMPLETE_SITE_MAP.md)** - Full site navigation
- **[ADMIN_GUIDE.md](ADMIN_GUIDE.md)** - Admin panel guide  
- **[IMAGE_UPLOAD_GUIDE.md](IMAGE_UPLOAD_GUIDE.md)** - Upload images

### REST API
- **[API_QUICK_START.md](API_QUICK_START.md)** ⭐ - API in 2 minutes
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Complete API reference (all endpoints, examples, models)
- **ShopHub_API.postman_collection.json** - Import to Postman

### Analytics
- **[ANALYTICS_SETUP.md](ANALYTICS_SETUP.md)** - GTM/GA4 setup
- **[DATA_LAYER_REFERENCE.md](DATA_LAYER_REFERENCE.md)** - Event reference

### Help
- **[SETUP.md](SETUP.md)** - Detailed installation
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Fix issues
- **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)** - Technical overview

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Frontend**: EJS Templates, CSS3
- **Authentication**: JWT, bcrypt
- **API**: RESTful JSON API
- **File Upload**: Multer
