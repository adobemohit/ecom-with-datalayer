# E-Commerce Website

A full-featured e-commerce website built with Node.js, Express, MongoDB, and EJS templates.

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

### Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Start MongoDB:**
```bash
brew services start mongodb-community
```

3. **Seed the database:**
```bash
npm run seed
```

4. **Start the server:**
```bash
npm run dev
```

5. **Open browser:** http://localhost:3000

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

### Login Credentials

After seeding, you can login with:

**Regular User:**
- **Email:** test@example.com
- **Password:** password123

**Admin User (for adding products):**
- **Email:** admin@example.com
- **Password:** admin123
- **Admin Panel:** http://localhost:3000/admin

## Documentation

- **[QUICK_START.md](QUICK_START.md)** ⭐ - Start here! Complete setup in 3 steps
- **[SETUP.md](SETUP.md)** - Detailed setup and installation
- **[NEW_PAGES_GUIDE.md](NEW_PAGES_GUIDE.md)** - All pages explained
- **[COMPLETE_SITE_MAP.md](COMPLETE_SITE_MAP.md)** - Full site navigation map
- **[ADMIN_GUIDE.md](ADMIN_GUIDE.md)** - Admin panel usage guide  
- **[IMAGE_UPLOAD_GUIDE.md](IMAGE_UPLOAD_GUIDE.md)** - Image upload documentation
- **[ANALYTICS_SETUP.md](ANALYTICS_SETUP.md)** - Google Analytics & Tag Manager setup
- **[DATA_LAYER_REFERENCE.md](DATA_LAYER_REFERENCE.md)** - Analytics data layer reference
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues and fixes
- **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)** - Complete feature overview

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Frontend**: EJS Templates, CSS3
- **Authentication**: JWT, bcrypt
