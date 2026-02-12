# 🎯 Complete Setup Guide with Demo Credentials

## 📋 Table of Contents
1. [Quick Setup](#quick-setup)
2. [Demo Credentials](#demo-credentials)
3. [API Access](#api-access)
4. [Testing Guide](#testing-guide)
5. [All URLs](#all-urls)

---

## Quick Setup

### Prerequisites
- Node.js (v14+)
- MongoDB

### Installation Steps

```bash
# 1. Navigate to project
cd /Users/mohit/Documents/ecom

# 2. Install dependencies (already done)
npm install

# 3. Start MongoDB
brew services start mongodb-community

# 4. Seed database with demo data
npm run seed

# 5. Start server
npm run dev
```

**Server URL:** http://localhost:3000

---

## 🔐 Demo Credentials

### Customer Account

**Login Details:**
```
Email: test@example.com
Password: password123
```

**What You Can Do:**
- ✅ Browse all products
- ✅ Search and filter
- ✅ Add items to cart
- ✅ Complete checkout
- ✅ View order history
- ✅ Track orders

**Profile Info:**
- Name: Test User
- Phone: 1234567890
- Address: 123 Main St, New York, NY 10001, USA

---

### Admin Account

**Login Details:**
```
Email: admin@example.com
Password: admin123
```

**What You Can Do:**
- ✅ Everything customers can do
- ✅ Access admin panel (/admin)
- ✅ Add new products
- ✅ Upload product images
- ✅ Edit/delete products
- ✅ Manage categories
- ✅ Manage brands
- ✅ View all orders
- ✅ See dashboard statistics

**Profile Info:**
- Name: Admin User
- Phone: 0987654321
- Address: 456 Admin Ave, New York, NY 10002, USA

---

## 🌐 Website Access

### Public Pages (No Login Required)

| Page | URL | Description |
|------|-----|-------------|
| Homepage | http://localhost:3000/ | Hero, categories, featured products |
| Shop | http://localhost:3000/shop | Browse all 50 products |
| About | http://localhost:3000/about | Company information |
| Contact | http://localhost:3000/contact | Contact form & info |
| Login | http://localhost:3000/login | User login |
| Register | http://localhost:3000/register | Create account |

### Customer Pages (Login Required)

| Page | URL | Login As |
|------|-----|----------|
| Shopping Cart | http://localhost:3000/cart | test@example.com |
| Checkout | http://localhost:3000/checkout | test@example.com |
| My Orders | http://localhost:3000/orders | test@example.com |

### Admin Pages (Admin Login Required)

| Page | URL | Login As |
|------|-----|----------|
| Admin Dashboard | http://localhost:3000/admin | admin@example.com |
| Manage Products | http://localhost:3000/admin/products | admin@example.com |
| Add Product | http://localhost:3000/admin/products/add | admin@example.com |
| Manage Categories | http://localhost:3000/admin/categories | admin@example.com |
| Manage Brands | http://localhost:3000/admin/brands | admin@example.com |

---

## 🔌 API Access

### Base URL
```
http://localhost:3000/api
```

### Getting API Token

**Step 1: Login via API**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": { ... }
  }
}
```

**Step 2: Copy the token**

**Step 3: Use in requests**
```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### API Demo Credentials

Same as website credentials:

**Customer API Access:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Admin API Access:**
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Quick API Tests (No Auth Required)

**Get All Products:**
```bash
curl http://localhost:3000/api/products
```
Or browser: http://localhost:3000/api/products

**Get Categories:**
```bash
curl http://localhost:3000/api/categories
```
Or browser: http://localhost:3000/api/categories

**Search Products:**
```bash
curl http://localhost:3000/api/search?q=headphones
```
Or browser: http://localhost:3000/api/search?q=headphones

---

## 📦 Postman Setup

### Import Collection

1. **Open Postman**
2. Click **Import**
3. Select file: `ShopHub_API.postman_collection.json`
4. Collection imported with all endpoints!

### Auto-Login Feature

The collection has auto-login:
1. Go to **Authentication** folder
2. Run **"Login User"** request
3. **Token automatically saved!**
4. All protected endpoints now work

### Pre-configured Requests

The collection includes:
- ✅ 20+ API requests
- ✅ Auto-token management
- ✅ Environment variables
- ✅ Example request bodies
- ✅ Organized folders

### Variables Set

- `baseUrl` = http://localhost:3000/api
- `token` = (auto-filled after login)

---

## 🧪 Testing Guide

### Test Customer Flow

**1. Login as Customer**
```
Website: http://localhost:3000/login
Email: test@example.com
Password: password123
```

**2. Browse Products**
- Go to http://localhost:3000/shop
- Try filters (category, brand)
- Search for "headphones"

**3. Add to Cart**
- Click any product
- Click "Add to Cart"
- Go to http://localhost:3000/cart

**4. Checkout**
- Click "Proceed to Checkout"
- Fill in shipping info (pre-filled)
- Select payment method
- Click "Place Order"

**5. View Order**
- See order confirmation
- Go to http://localhost:3000/orders
- View order history

### Test Admin Flow

**1. Login as Admin**
```
Website: http://localhost:3000/login
Email: admin@example.com
Password: admin123
```

**2. Access Admin Panel**
- Click "⚙️ Admin" in navbar
- Or go to http://localhost:3000/admin

**3. Add New Product**
- Click "➕ Add New Product"
- Fill in form:
  - Name: Test Product
  - SKU: TEST-001
  - Description: This is a test product
  - Price: 29.99
  - Category: Select any
  - Brand: Select any
  - Stock: 100
  - Upload image OR use URL OR leave blank
- Click "Create Product"

**4. View Product**
- Go back to shop
- See your new product!

### Test API Flow

**1. Test Public Endpoint (No Auth)**
```bash
curl http://localhost:3000/api/products?limit=5
```

**2. Login via API**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**3. Copy Token from Response**

**4. Test Protected Endpoint**
```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**5. Add to Cart via API**

First, get a product ID:
```bash
curl http://localhost:3000/api/products?limit=1
```

Then add to cart:
```bash
curl -X POST http://localhost:3000/api/cart/add \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productId":"PRODUCT_ID_HERE","quantity":1}'
```

---

## 📊 What's Included

### Database (After Seeding)

- **50 Products**
  - 10 Electronics (SKU: ELE-TEC-001 to ELE-TEC-010)
  - 10 Clothing (SKU: CLO-STY-011 to CLO-STY-020)
  - 10 Home & Kitchen (SKU: HOM-HOM-021 to HOM-HOM-030)
  - 10 Sports & Outdoors (SKU: SPO-ACT-031 to SPO-ACT-040)
  - 10 Books (SKU: BOO-REA-041 to BOO-REA-050)

- **5 Categories**
  - Electronics
  - Clothing
  - Home & Kitchen
  - Sports & Outdoors
  - Books

- **5 Brands**
  - TechPro
  - StyleHub
  - HomeEssentials
  - ActiveLife
  - ReadMore

- **2 Users**
  - Test User (customer)
  - Admin User (admin)

### Features Available

**Website:**
- ✅ 16+ pages (home, shop, about, contact, etc.)
- ✅ User authentication
- ✅ Shopping cart
- ✅ Checkout process
- ✅ Order tracking
- ✅ Admin panel
- ✅ Image upload
- ✅ Analytics tracking

**REST API:**
- ✅ 15+ endpoints
- ✅ Product CRUD operations
- ✅ Cart management
- ✅ Order creation
- ✅ Search functionality
- ✅ JWT authentication
- ✅ Pagination support

---

## 🎯 Quick Testing Checklist

### Website Testing
- [ ] Visit homepage - loads with hero section
- [ ] Browse shop - 50 products display
- [ ] Search "headphones" - results show
- [ ] Click product - detail page loads
- [ ] Login as customer - authentication works
- [ ] Add to cart - cart updates
- [ ] Checkout - form validates
- [ ] Place order - confirmation shows
- [ ] View orders - history displays
- [ ] Logout - redirects to home
- [ ] Login as admin - admin badge shows
- [ ] Access admin panel - dashboard loads
- [ ] Add product - image upload works
- [ ] View new product - appears in shop

### API Testing
- [ ] GET /api/products - returns 50 products
- [ ] GET /api/categories - returns 5 categories
- [ ] GET /api/brands - returns 5 brands
- [ ] POST /api/auth/login - returns token
- [ ] GET /api/cart (with token) - returns cart
- [ ] POST /api/cart/add - adds to cart
- [ ] GET /api/search?q=test - returns results

### Postman Testing
- [ ] Import collection
- [ ] Run "Login User"
- [ ] Token auto-saved
- [ ] Run "Get All Products"
- [ ] Run "Add to Cart"
- [ ] Run "Get Cart"
- [ ] Run "Create Order"

---

## 🔑 All Credentials Summary

### Website Login

| Account Type | Email | Password | Access |
|--------------|-------|----------|--------|
| **Customer** | test@example.com | password123 | Shop, cart, checkout, orders |
| **Admin** | admin@example.com | admin123 | Everything + admin panel |

### API Access

| Purpose | Email | Password | Token |
|---------|-------|----------|-------|
| **API Customer** | test@example.com | password123 | Login via /api/auth/login |
| **API Admin** | admin@example.com | admin123 | Login via /api/auth/login |

### Database Access

| Database | URI | User | Password |
|----------|-----|------|----------|
| **MongoDB** | mongodb://localhost:27017/ecommerce | (none) | (none) |

**Access via:**
```bash
mongosh
use ecommerce
db.products.find().limit(5)
```

---

## 📱 All URLs Reference

### Main Website

```
Homepage:         http://localhost:3000/
Shop:             http://localhost:3000/shop
About:            http://localhost:3000/about
Contact:          http://localhost:3000/contact
Login:            http://localhost:3000/login
Register:         http://localhost:3000/register
Cart:             http://localhost:3000/cart
Checkout:         http://localhost:3000/checkout
Orders:           http://localhost:3000/orders
Admin Panel:      http://localhost:3000/admin
```

### API Endpoints

```
Base URL:         http://localhost:3000/api

Products:         /api/products
Product by ID:    /api/products/:id
Product by SKU:   /api/products/sku/:sku
Categories:       /api/categories
Brands:           /api/brands
Cart:             /api/cart
Orders:           /api/orders
Search:           /api/search?q=query
Login:            /api/auth/login
Register:         /api/auth/register
Current User:     /api/auth/me
```

---

## 🎁 Sample Data

### Sample Products (After Seeding)

**Electronics:**
- Wireless Bluetooth Headphones - SKU: ELE-TEC-001 - $79.99
- Smart Watch Pro - SKU: ELE-TEC-002 - $199.99
- Portable Bluetooth Speaker - SKU: ELE-TEC-003 - $49.99
- (7 more...)

**Clothing:**
- Classic Cotton T-Shirt - SKU: CLO-STY-011 - $19.99
- Slim Fit Jeans - SKU: CLO-STY-012 - $49.99
- (8 more...)

**Home & Kitchen:**
- Stainless Steel Cookware Set - SKU: HOM-HOM-021 - $129.99
- (9 more...)

**Sports & Outdoors:**
- Yoga Mat Premium - SKU: SPO-ACT-031 - $29.99
- (9 more...)

**Books:**
- The Art of Programming - SKU: BOO-REA-041 - $34.99
- (9 more...)

### Sample Categories

1. **Electronics** - Electronic devices and gadgets
2. **Clothing** - Fashion and apparel
3. **Home & Kitchen** - Home appliances and kitchen items
4. **Sports & Outdoors** - Sports equipment and outdoor gear
5. **Books** - Books and literature

### Sample Brands

1. **TechPro** - Premium electronics brand
2. **StyleHub** - Modern fashion brand
3. **HomeEssentials** - Quality home products
4. **ActiveLife** - Sports and fitness brand
5. **ReadMore** - Book publisher and distributor

---

## 🧪 Complete Testing Workflow

### Scenario 1: Customer Shopping Journey

**Step 1: Create Account**
1. Go to http://localhost:3000/register
2. Fill in:
   - Name: Your Name
   - Email: yourname@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Register"
4. Automatically logged in

**Step 2: Browse & Shop**
1. Homepage shows featured products
2. Click "Shop" or category card
3. Filter by category: Electronics
4. Search: "headphones"
5. Sort: Price Low to High
6. Click product to view details

**Step 3: Add to Cart**
1. On product page
2. Select quantity: 2
3. Click "Add to Cart"
4. Click "Cart" in navbar
5. See items in cart

**Step 4: Checkout**
1. Click "Proceed to Checkout"
2. Review shipping address (pre-filled)
3. Select payment: Cash on Delivery
4. Click "Place Order"

**Step 5: Confirm Order**
1. See order confirmation
2. Click "My Orders"
3. View order history
4. Click order to see details

### Scenario 2: Admin Product Management

**Step 1: Admin Login**
1. Logout if logged in
2. Go to http://localhost:3000/login
3. Email: admin@example.com
4. Password: admin123
5. Click "Login"

**Step 2: Access Admin Panel**
1. See "⚙️ Admin" button in navbar
2. Click it
3. Admin dashboard loads

**Step 3: Add New Product**
1. Click "Products" in admin nav
2. Click "➕ Add New Product"
3. Fill form:
   ```
   Name: Premium Wireless Mouse
   SKU: MOUSE-2024-001
   Description: Ergonomic wireless mouse with precision tracking
   Price: 34.99
   Original Price: 49.99
   Category: Electronics
   Brand: TechPro
   Stock: 75
   ```
4. **Image Options:**
   - **Option A:** Click "Upload New Image" → Select image file
   - **Option B:** Enter URL in "Image URL" field
   - **Option C:** Leave blank for auto-placeholder
5. Check "Featured Product"
6. Click "Create Product"

**Step 4: Verify Product**
1. Go to shop: http://localhost:3000/shop
2. Your product appears in list!
3. Click to view details

**Step 5: Edit Product**
1. Back to admin products
2. Click "Edit" next to your product
3. Change price to 29.99
4. Upload different image
5. Click "Update Product"

**Step 6: Manage Categories**
1. Click "Categories" in admin nav
2. Add new category:
   - Name: Home Decor
   - Description: Beautiful home decorations
3. Click "Add Category"
4. See in category list

### Scenario 3: API Testing

**Step 1: Get Products (No Auth)**
```bash
curl http://localhost:3000/api/products?limit=5
```

**Step 2: Login & Get Token**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Step 3: Copy Token from Response**
Look for: `"token": "eyJhbG..."`

**Step 4: Get Cart**
```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Step 5: Get a Product ID**
```bash
curl http://localhost:3000/api/products?limit=1
```
Copy the `_id` from first product

**Step 6: Add to Cart**
```bash
curl -X POST http://localhost:3000/api/cart/add \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productId":"PRODUCT_ID","quantity":2}'
```

**Step 7: View Updated Cart**
```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Step 8: Create Order**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "street": "123 Test St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "paymentMethod": "cash_on_delivery"
  }'
```

### Scenario 4: Postman Testing

**Step 1: Import Collection**
- Open Postman
- Import `ShopHub_API.postman_collection.json`

**Step 2: Test Endpoints**
1. **Authentication** → **Login User**
2. Check response - token saved automatically
3. **Products** → **Get All Products**
4. **Products** → **Search Products**
5. **Products** → **Get Product by ID** (use ID from previous response)
6. **Cart** → **Add to Cart** (use product ID)
7. **Cart** → **Get Cart**
8. **Orders** → **Create Order**
9. **Orders** → **Get All Orders**

---

## 🎨 Image Upload Testing

### Test 1: Upload from Computer

1. Login as admin
2. Admin → Products → Add New Product
3. Fill required fields
4. Click "Choose File" under "Upload New Image"
5. Select JPG/PNG file from computer (< 5MB)
6. See preview
7. Click "Create Product"
8. Image uploaded to `/public/uploads/products/`

### Test 2: Use Image URL

1. Same as above, but:
2. Enter URL in "Image URL" field
   ```
   https://via.placeholder.com/400x400/10B981/ffffff?text=My+Product
   ```
3. Click "Create Product"
4. Image displays from URL

### Test 3: Auto Placeholder

1. Same as above, but:
2. Leave both upload and URL blank
3. Click "Create Product"
4. Colored placeholder auto-generated based on category

---

## 📊 Analytics Testing

### Test Data Layer

**On any page:**
1. Open browser console (F12)
2. Type: `dataLayer`
3. See array of events

**On specific pages:**
- **Homepage:** `view_item_list` event with featured products
- **Shop:** `view_item_list` with all products
- **Product Page:** `view_item` with product details
- **Cart:** `view_cart` with cart items
- **Checkout:** `begin_checkout` with products
- **Order Confirmation:** `purchase` with transaction

**View Latest Event:**
```javascript
dataLayer[dataLayer.length - 1]
```

---

## 🔍 Troubleshooting Demo Access

### Can't Login?

**Check:**
1. Database seeded? Run `npm run seed`
2. Correct credentials? See above
3. Server running? Check terminal
4. MongoDB running? Run `mongosh` to test

### Products Not Showing?

**Check:**
1. Database seeded? Run `npm run seed`
2. Server running? Check console
3. MongoDB connected? See server logs

### Admin Panel Access Denied?

**Must use admin account:**
- Email: admin@example.com
- Password: admin123

**Regular users can't access admin panel!**

### API Returns 401 Unauthorized?

**Need token:**
1. Login via /api/auth/login
2. Copy token from response
3. Add to header: `Authorization: Bearer TOKEN`

### Image Upload Fails?

**Check:**
1. File size < 5MB?
2. File type: JPG, PNG, GIF, WebP?
3. Directory exists? `/public/uploads/products/`
4. Permissions OK? `chmod 755 public/uploads`

---

## 📞 Support

### Documentation
- **API_DOCUMENTATION.md** - Full API reference
- **API_QUICK_START.md** - API quick start
- **ADMIN_GUIDE.md** - Admin panel guide
- **TROUBLESHOOTING.md** - Common issues

### Testing Tools
- **Postman Collection** - Pre-configured requests
- **Browser Console** - Test data layer
- **cURL** - Command line testing

### Database Access
```bash
mongosh
use ecommerce

# View all users
db.users.find().pretty()

# View all products
db.products.find().limit(5).pretty()

# Count products
db.products.countDocuments()

# Find admin users
db.users.find({ isAdmin: true })
```

---

## 🎉 Summary

**You have everything you need:**

✅ **2 Demo accounts** (customer + admin)  
✅ **50 Products** with real data  
✅ **Complete website** (16+ pages)  
✅ **REST API** (15+ endpoints)  
✅ **Postman collection** ready to import  
✅ **Image upload** system  
✅ **Analytics** tracking  
✅ **Full documentation**  

**Start exploring your e-commerce platform now!** 🚀

---

## 📖 Quick Reference Card

```
┌─────────────────────────────────────────────────────┐
│  SHOPHUB E-COMMERCE - QUICK REFERENCE               │
├─────────────────────────────────────────────────────┤
│  CUSTOMER LOGIN                                     │
│  Email: test@example.com                            │
│  Password: password123                              │
├─────────────────────────────────────────────────────┤
│  ADMIN LOGIN                                        │
│  Email: admin@example.com                           │
│  Password: admin123                                 │
├─────────────────────────────────────────────────────┤
│  WEBSITE                                            │
│  Homepage: http://localhost:3000/                   │
│  Shop: http://localhost:3000/shop                   │
│  Admin: http://localhost:3000/admin                 │
├─────────────────────────────────────────────────────┤
│  API                                                │
│  Base: http://localhost:3000/api                    │
│  Products: /api/products                            │
│  Login: /api/auth/login                             │
├─────────────────────────────────────────────────────┤
│  COMMANDS                                           │
│  Seed: npm run seed                                 │
│  Start: npm run dev                                 │
│  MongoDB: brew services start mongodb-community     │
└─────────────────────────────────────────────────────┘
```

**Print this or save to your notes!** 📌
