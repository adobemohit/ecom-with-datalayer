# Admin Panel Guide

## Admin Access

After running `npm run seed`, you can access the admin panel with these credentials:

- **Email:** admin@example.com
- **Password:** admin123
- **Admin URL:** http://localhost:3000/admin

## Admin Features

### 1. Dashboard
- View total products count
- View total orders count
- See recent orders
- Quick access to common actions

### 2. Product Management

**View All Products:**
- Navigate to Admin → Products
- See all products in a table format
- View product details (name, category, brand, price, stock)

**Add New Product:**
1. Click "Add New Product" button
2. Fill in the form:
   - Product Name * (required)
   - SKU * (required, unique identifier, e.g., PROD-001)
   - Description * (required)
   - Price * (required)
   - Original Price (optional, for showing discounts)
   - Category * (required, select from dropdown)
   - Brand * (required, select from dropdown)
   - Stock Quantity * (required)
   - Product Image:
     - **Option 1:** Upload image from computer (JPG, PNG, GIF, WebP - Max 5MB)
     - **Option 2:** Enter image URL
     - **Option 3:** Leave blank for auto-generated colored placeholder
   - Featured Product (checkbox)
3. Click "Create Product"

**Edit Product:**
1. Go to Products page
2. Click "Edit" button next to any product
3. Update the fields
4. Click "Update Product"

**Delete Product:**
1. Go to Products page
2. Click "Delete" button next to any product
3. Confirm deletion

### 3. Category Management

**View Categories:**
- Navigate to Admin → Categories
- See all existing categories

**Add New Category:**
1. Fill in the form on the left side:
   - Category Name * (required)
   - Description (optional)
2. Click "Add Category"
3. The slug is automatically generated from the name

**Delete Category:**
1. Click "Delete" button next to any category
2. Confirm deletion
3. **Note:** Products using this category may be affected

### 4. Brand Management

**View Brands:**
- Navigate to Admin → Brands
- See all existing brands

**Add New Brand:**
1. Fill in the form on the left side:
   - Brand Name * (required)
   - Description (optional)
2. Click "Add Brand"
3. The slug is automatically generated from the name

**Delete Brand:**
1. Click "Delete" button next to any brand
2. Confirm deletion
3. **Note:** Products using this brand may be affected

## Navigation

The admin panel has a dedicated navigation bar with links to:
- Dashboard
- Products
- Categories
- Brands
- View Store (opens customer-facing site in new tab)

## Admin Badge

When logged in as an admin user, you'll see an "⚙️ Admin" link in the main store navigation that takes you to the admin panel.

## Product Form Fields

### Required Fields:
- **Name:** Product name (e.g., "Wireless Headphones")
- **SKU:** Unique Stock Keeping Unit (e.g., "ELE-TEC-001")
  - Auto-converted to uppercase
  - Must be unique across all products
- **Description:** Detailed product description
- **Price:** Current selling price (e.g., 79.99)
- **Category:** Select from existing categories
- **Brand:** Select from existing brands
- **Stock:** Number of items in stock

### Optional Fields:
- **Original Price:** For showing discounts/sales
- **Product Image:** Three options:
  1. **Upload File:** Select image from your computer
     - Allowed formats: JPG, JPEG, PNG, GIF, WebP
     - Maximum file size: 5MB
     - Images stored in `/public/uploads/products/`
  2. **Image URL:** Enter external image URL
     - Example: `https://example.com/product.jpg`
  3. **Auto Placeholder:** Leave both blank
     - Generates colored placeholder with product name
     - Color varies by category
- **Featured:** Checkbox to mark as featured product

## Tips

1. **Add Categories First:** Before adding products, make sure you have categories created
2. **Add Brands First:** Create brands before creating products
3. **SKU Format:** Use a consistent format like:
   - `CAT-BRA-001` (Category-Brand-Number)
   - `PROD-2024-001` (Product-Year-Number)
   - SKUs are automatically converted to uppercase
4. **Product Images:**
   - **Best Practice:** Upload images from computer for better control
   - **Quick Testing:** Use auto-generated placeholders
   - **External Images:** Use URLs for images hosted elsewhere
   - Images are automatically deleted when product is deleted
5. **Stock Management:** Set stock to 0 to mark as out of stock
6. **Featured Products:** Use sparingly for promotional items (shows badge)

## Product Display

Products you add will immediately appear on the main store:
- Browse page with filters
- Search functionality
- Category filtering
- Brand filtering

## Security

- Only users with `isAdmin: true` can access the admin panel
- Admin routes are protected by authentication middleware
- Regular users cannot access admin features

## Examples

### Adding a New Electronics Product:

```
Name: Bluetooth Speaker Pro
Description: High-quality portable speaker with 20-hour battery life
Price: 89.99
Original Price: 119.99
Category: Electronics
Brand: TechPro
Stock: 50
Image: https://via.placeholder.com/300x300?text=Speaker
Featured: ✓
```

### Adding a New Category:

```
Name: Home Decor
Description: Beautiful items to decorate your home
```

### Adding a New Brand:

```
Name: HomeStyle
Description: Premium home and lifestyle brand
```

## Troubleshooting

**Can't access admin panel:**
- Make sure you're logged in as admin user (admin@example.com)
- Check that the user has `isAdmin: true` in database

**Products not showing:**
- Verify category and brand are selected
- Check that stock is greater than 0 for product to show as "In Stock"

**Image not loading:**
- Verify the image URL is valid and accessible
- Use placeholder URLs for testing

## Need Help?

If you need to make a user an admin manually, you can update the database:

```javascript
// In MongoDB shell or using a script
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { isAdmin: true } }
)
```

---

Happy managing! 🎉
