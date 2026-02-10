# E-Commerce Website - Project Overview

## 🎉 What Was Created

A full-featured e-commerce website with Node.js backend, MongoDB database, and server-side rendered pages using EJS templates.

## ✨ Features Implemented

### 1. **User Authentication**
   - User registration with validation
   - Secure login with JWT tokens
   - Password hashing with bcrypt
   - Protected routes for authenticated users
   - Session management with cookies
   - Admin role and admin-only routes

### 2. **Product Management**
   - 50 dummy products across 5 categories
   - 5 brands (TechPro, StyleHub, HomeEssentials, ActiveLife, ReadMore)
   - 5 categories (Electronics, Clothing, Home & Kitchen, Sports & Outdoors, Books)
   - Product images, descriptions, pricing
   - Stock management
   - Featured products
   - Product ratings and reviews

### 3. **Shopping Features**
   - Browse all products
   - Filter by category
   - Filter by brand
   - Search products by name/description
   - Sort by price (high/low)
   - Sort by name (A-Z, Z-A)
   - Product detail pages
   - Related products suggestions

### 4. **Shopping Cart**
   - Add products to cart
   - Update quantities
   - Remove items
   - Real-time total calculation
   - Stock validation
   - Persistent cart per user

### 5. **Checkout Process**
   - Shipping address form
   - Multiple payment methods (Credit Card, Debit Card, PayPal, Cash on Delivery)
   - Order summary
   - Stock verification before order
   - Automatic stock updates after purchase

### 6. **Order Management**
   - View all orders
   - Order details page
   - Order status tracking (pending, processing, shipped, delivered, cancelled)
   - Order history

### 7. **Admin Panel** 🆕
   - Full admin dashboard
   - Add, edit, and delete products
   - **Image Upload System:**
     - Upload images from computer (JPG, PNG, GIF, WebP)
     - Use external image URLs
     - Auto-generated color-coded placeholders
     - Automatic file cleanup on delete
   - **SKU Management:**
     - Unique product SKU codes
     - Auto-uppercase formatting
     - SKU validation and uniqueness check
   - Manage categories
   - Manage brands
   - View all orders
   - Admin-only protected routes
   - Product stock management

### 8. **Modern UI/UX**
   - Responsive design (mobile, tablet, desktop)
   - Clean, modern interface
   - Smooth transitions and hover effects
   - Color-coded status badges
   - Intuitive navigation
   - Professional styling with CSS variables
   - Dedicated admin interface

## 📁 Project Structure

```
ecom/
├── models/                  # Database models
│   ├── User.js             # User model with auth
│   ├── Product.js          # Product model (with SKU)
│   ├── Category.js         # Category model
│   ├── Brand.js            # Brand model
│   ├── Cart.js             # Shopping cart model
│   └── Order.js            # Order model
│
├── routes/                  # API routes
│   ├── auth.js             # Login/Register routes
│   ├── products.js         # Product listing routes
│   ├── cart.js             # Cart operations
│   ├── checkout.js         # Checkout process
│   ├── orders.js           # Order management
│   └── admin.js            # Admin panel routes
│
├── middleware/              # Custom middleware
│   └── auth.js             # Authentication middleware
│
├── config/                  # Configuration
│   └── multer.js           # Image upload configuration
│
├── views/                   # EJS templates
│   ├── admin/              # Admin panel views
│   │   ├── dashboard.ejs   # Admin dashboard
│   │   ├── products.ejs    # Product management
│   │   ├── product-form.ejs # Add/Edit product form
│   │   ├── categories.ejs  # Category management
│   │   └── brands.ejs      # Brand management
│   ├── index.ejs           # Home page (product listing)
│   ├── product.ejs         # Product detail page
│   ├── login.ejs           # Login page
│   ├── register.ejs        # Registration page
│   ├── cart.ejs            # Shopping cart
│   ├── checkout.ejs        # Checkout page
│   ├── orders.ejs          # Orders list
│   └── order-detail.ejs    # Single order view
│
├── public/                  # Static files
│   ├── css/
│   │   └── style.css       # Main stylesheet
│   └── uploads/            # Uploaded product images
│       └── products/       # Product image storage
│
├── server.js               # Express server setup
├── seed.js                 # Database seeding script
├── package.json            # Dependencies
├── .env                    # Environment variables
├── .env.example            # Example env file
├── README.md               # Project readme
├── SETUP.md                # Setup instructions
├── ADMIN_GUIDE.md          # Admin panel guide
├── IMAGE_UPLOAD_GUIDE.md   # Image upload documentation
└── PROJECT_OVERVIEW.md     # This file
```

## 🛠️ Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

**Frontend:**
- EJS (Embedded JavaScript templates)
- CSS3 with custom properties
- Responsive design
- Server-side rendering

**Database:**
- MongoDB (NoSQL database)
- Collections: Users, Products, Categories, Brands, Carts, Orders

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- HTTP-only cookies for token storage
- Protected routes requiring authentication
- Input validation
- Secure session management

## 📊 Database Schema

### User
- name, email, password (hashed)
- address (street, city, state, zipCode, country)
- phone, createdAt

### Product
- name, description, price, originalPrice
- category, brand (references)
- image, stock, inStock
- featured, rating, reviews

### Category
- name, description, slug

### Brand
- name, description, slug

### Cart
- user (reference)
- items (array of { product, quantity })

### Order
- user (reference)
- items (array of order items)
- totalAmount
- shippingAddress
- paymentMethod, status
- createdAt

## 🎯 Key Functionalities

1. **Browse Products**: Filter by category, brand, search, and sort
2. **User Registration**: Create account with validation
3. **User Login**: Secure authentication with JWT
4. **Add to Cart**: Add products with quantity selection
5. **Update Cart**: Change quantities or remove items
6. **Checkout**: Enter shipping info and select payment method
7. **Place Order**: Create order and update stock
8. **View Orders**: See order history and details
9. **Responsive Design**: Works on all devices

## 🚀 Getting Started

See [SETUP.md](SETUP.md) for detailed setup instructions.

**Quick start:**
```bash
# Install dependencies
npm install

# Start MongoDB
brew services start mongodb-community

# Seed database
npm run seed

# Start server
npm run dev

# Visit http://localhost:3000
```

## 👤 Login Accounts

After running `npm run seed`, you can login with:

**Regular User:**
- **Email:** test@example.com
- **Password:** password123

**Admin User:**
- **Email:** admin@example.com
- **Password:** admin123
- **Admin Panel:** http://localhost:3000/admin

## 🎨 UI Highlights

- **Modern Design**: Clean, professional interface
- **Responsive**: Mobile-first design
- **Color Scheme**: Blue primary color with status-based colors
- **Typography**: System font stack for optimal performance
- **Components**: Cards, badges, buttons, forms
- **Status Indicators**: Color-coded order statuses
- **Product Cards**: Hover effects, featured badges
- **Navigation**: Sticky navbar with cart icon

## 📝 Available NPM Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with dummy data

## 🔄 Workflow

1. User registers or logs in
2. Browses products (can filter/search/sort)
3. Views product details
4. Adds products to cart
5. Reviews cart and updates quantities
6. Proceeds to checkout
7. Enters shipping address
8. Selects payment method
9. Places order
10. Views order confirmation
11. Can view all orders in order history

## 🎁 Dummy Data Includes

- **50 Products** across 5 categories
- **5 Brands**: TechPro, StyleHub, HomeEssentials, ActiveLife, ReadMore
- **5 Categories**: Electronics, Clothing, Home & Kitchen, Sports & Outdoors, Books
- **1 Test User**: test@example.com / password123

## 💡 Future Enhancements (Not Implemented)

- Product image uploads
- User profile management
- Admin dashboard
- Product reviews and ratings system
- Wishlist functionality
- Email notifications
- Payment gateway integration
- Inventory management
- Discount codes/coupons
- Advanced search with autocomplete

## 📄 License

This is a demo project for learning purposes.

---

**Enjoy your e-commerce platform!** 🛍️
