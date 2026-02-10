# Complete Site Map

## 🌐 All Pages & Routes

### Public Pages (No Login Required)

| Page | URL | Description |
|------|-----|-------------|
| **Homepage** | `/` | Hero, features, categories, featured products, testimonials |
| **Shop** | `/shop` | All products with filters (category, brand, search, sort) |
| **Product Detail** | `/product/:id` | Full product info, add to cart, related products |
| **About Us** | `/about` | Company story, values, stats, benefits |
| **Contact** | `/contact` | Contact form, info, FAQ |
| **Login** | `/login` | User login form |
| **Register** | `/register` | New account creation |
| **404 Error** | `*` | Any invalid URL |

### Protected Pages (Login Required)

| Page | URL | Description |
|------|-----|-------------|
| **Shopping Cart** | `/cart` | View cart, update quantities, remove items |
| **Checkout** | `/checkout` | Shipping address, payment method |
| **My Orders** | `/orders` | All user orders |
| **Order Detail** | `/orders/:id` | Single order details |

### Admin Pages (Admin Only)

| Page | URL | Description |
|------|-----|-------------|
| **Admin Dashboard** | `/admin` | Stats, recent orders, quick actions |
| **Manage Products** | `/admin/products` | View all products, edit, delete |
| **Add Product** | `/admin/products/add` | Create new product with image upload |
| **Edit Product** | `/admin/products/edit/:id` | Update product, replace image |
| **Manage Categories** | `/admin/categories` | View, add, delete categories |
| **Manage Brands** | `/admin/brands` | View, add, delete brands |

## 🎨 Page Components

### Reusable Partials

1. **Navbar** (`/views/partials/navbar.ejs`)
   - Logo
   - Navigation links
   - User menu
   - Admin badge
   - Cart icon
   - Login/Register buttons

2. **Footer** (`/views/partials/footer.ejs`)
   - Company info
   - Quick links
   - Customer service links
   - Newsletter form
   - Social media
   - Legal links

3. **Data Layer** (`/views/partials/datalayer.ejs`)
   - Analytics initialization
   - GTM integration
   - Event tracking

## 📊 Analytics Events by Page

| Page | Event | Data Tracked |
|------|-------|--------------|
| Homepage | `view_item_list` | Featured products |
| Shop | `view_item_list` or `search` | All products, filters |
| Product Detail | `view_item` | Product details (SKU, price, category, brand) |
| Cart | `view_cart` | Cart items, total value |
| Checkout | `begin_checkout` | Products being purchased |
| Order Confirmation | `purchase` | Transaction ID, items, total, payment |
| About/Contact | `page_view` | Basic page view |
| Admin | `page_view` | Admin activity |

## 🎯 User Flows

### First-Time Visitor

```
1. Homepage (/) 
   → See hero, features, categories
   → Browse featured products
   
2. Register (/register)
   → Create account
   
3. Shop (/shop)
   → Filter products
   → Search
   
4. Product Detail (/product/:id)
   → View details
   → Add to cart
   
5. Cart (/cart)
   → Review items
   → Update quantities
   
6. Checkout (/checkout)
   → Enter shipping
   → Select payment
   
7. Order Confirmation (/orders/:id)
   → View order details
   → Track status
```

### Returning Customer

```
1. Login (/login)
2. Homepage (/)
3. Shop (/shop) → Quick browse
4. Product → Add to cart
5. Checkout → Place order
6. My Orders (/orders) → View history
```

### Admin User

```
1. Login (/login) with admin account
2. Homepage → Click "⚙️ Admin"
3. Admin Dashboard (/admin)
4. Manage Products (/admin/products)
   → Add new product
   → Upload images
   → Edit existing
   → Delete products
5. Manage Categories & Brands
```

## 🔗 Internal Linking

### Homepage Links To:
- Shop (CTA buttons)
- Categories (category cards)
- Featured products (product cards)
- About (Learn More button)
- Register (Sign Up CTA)

### Navbar Links To:
- Home, Shop, About, Contact
- Admin (if admin)
- Orders, Cart (if logged in)
- Login, Register (if not logged in)

### Footer Links To:
- All main pages
- Customer service pages
- Legal pages
- Social media

### Breadcrumbs:
- Product detail: Home → Category → Product
- Order detail: Home → Orders → Order

## 📱 Responsive Behavior

### Mobile (< 480px)
- Single column layouts
- Stacked navigation
- Full-width buttons
- Hidden user name
- Simplified grids

### Tablet (481-768px)
- 2-column grids
- Side-by-side filters
- Optimized sidebar

### Desktop (> 768px)
- Multi-column layouts
- Sticky sidebars
- Full navigation
- All features visible

## 🎨 Design System

### Typography
- Headers: 2.5rem - 3.5rem
- Body: 1rem
- Small: 0.875rem
- Hero: 3.5rem

### Spacing
- Section padding: 4rem vertical
- Card padding: 2rem
- Gap: 1.5rem - 2rem

### Colors (CSS Variables)
- Primary: #2563eb (Blue)
- Success: #10b981 (Green)
- Danger: #ef4444 (Red)
- Warning: #f59e0b (Amber)
- Text: #1e293b (Dark)
- Background: #f8fafc (Light gray)

### Shadows
- Small: 0 1px 3px
- Medium: 0 4px 6px
- Large: 0 10px 15px

## 🚀 Quick Navigation

**For Customers:**
- Start: Homepage `/`
- Browse: Shop `/shop`
- Learn: About `/about`
- Help: Contact `/contact`
- Account: Login `/login`

**For Admins:**
- Panel: `/admin`
- Products: `/admin/products`
- Add: `/admin/products/add`
- Categories: `/admin/categories`
- Brands: `/admin/brands`

## 📊 Page Statistics

**Total Pages:** 16+
- **Public:** 8 pages
- **Protected:** 4 pages
- **Admin:** 6 pages

**Components:** 3 partials
**Routes:** 6 route files
**Models:** 6 database models

## 🎁 Page Features Summary

### Homepage
✅ Hero with CTA  
✅ 4 Feature cards  
✅ 5 Category cards  
✅ 8 Featured products  
✅ 6 Why choose cards  
✅ 3 Testimonials  
✅ Final CTA  

### Shop
✅ Sidebar filters  
✅ Search box  
✅ Category filter  
✅ Brand filter  
✅ Sort options  
✅ Product grid  
✅ Discount badges  

### Product Detail
✅ Large product image  
✅ Full description  
✅ Price with discount  
✅ Stock status  
✅ Add to cart  
✅ Related products  
✅ Breadcrumbs  

### About
✅ Company story  
✅ 4 Value cards  
✅ Statistics  
✅ 6 Benefits  
✅ CTA  

### Contact
✅ 4 Contact methods  
✅ Working form  
✅ 4 FAQ items  
✅ Validation  

### Cart
✅ Item list  
✅ Quantity update  
✅ Remove items  
✅ Order summary  
✅ Proceed to checkout  

### Checkout
✅ Shipping form  
✅ Payment options  
✅ Order summary  
✅ Product list  

### Orders
✅ Order history  
✅ Status badges  
✅ Order details  
✅ Product info  

### Admin Panel
✅ Dashboard stats  
✅ Product CRUD  
✅ Image upload  
✅ SKU management  
✅ Categories  
✅ Brands  

## 🔧 Technical Details

### Server-Side Rendering
All pages use EJS templates rendered on server

### Data Layer
All pages push analytics events

### Authentication
JWT tokens with cookie storage

### Image Handling
Upload or URL, auto-placeholders

### Database
MongoDB with Mongoose ODM

### File Structure
Organized with partials for reuse

---

## 🎯 Testing Checklist

- [ ] Visit homepage - hero loads
- [ ] Click categories - filters work
- [ ] Browse shop - all products show
- [ ] Search products - results update
- [ ] View product - details display
- [ ] Add to cart - cart updates
- [ ] Checkout - form works
- [ ] Place order - confirmation shows
- [ ] View about - content loads
- [ ] Submit contact - form works
- [ ] Test 404 - error page shows
- [ ] Login admin - dashboard loads
- [ ] Add product - upload works
- [ ] Check mobile - responsive works
- [ ] Console dataLayer - no errors

**Your complete e-commerce website is ready!** 🎉
