# Image Upload Guide

## Overview

The e-commerce platform supports three ways to add product images:
1. Upload from computer
2. Enter image URL
3. Auto-generated placeholders

## Upload from Computer

### How to Upload

1. Navigate to **Admin Panel** → **Products** → **Add New Product**
2. Scroll to the "Product Image" section
3. Click **"Upload New Image"** file selector
4. Choose an image from your computer
5. Preview will appear automatically
6. Fill in other product details
7. Click "Create Product"

### Specifications

- **Allowed Formats:** JPG, JPEG, PNG, GIF, WebP
- **Maximum Size:** 5MB per image
- **Storage Location:** `/public/uploads/products/`
- **File Naming:** Auto-generated unique names (e.g., `product-1707123456789-123456789.jpg`)

### Image Preview

- Preview appears immediately after selecting file
- Preview shown at actual size (max 300x300px)
- Can replace by selecting a different file
- Selecting a file clears any entered URL

## Image URL Method

### How to Use URL

1. In the product form, find "Product Image" section
2. Enter full image URL in **"Or Enter Image URL"** field
3. Example: `https://example.com/images/product.jpg`
4. URL takes precedence if no file is uploaded
5. Entering URL clears file selection

### URL Requirements

- Must be a valid, accessible URL
- Image should be hosted on reliable server
- HTTPS recommended for security
- Verify URL loads before saving

## Auto-Generated Placeholders

### When to Use

- Quick product creation during testing
- Temporary products without images yet
- Category-based color coding

### How it Works

If both file upload and URL are empty:
- System generates colored placeholder automatically
- Format: `https://via.placeholder.com/400x400/{color}/ffffff?text={ProductName}`
- Color varies by category:
  - **Electronics:** Indigo (#4F46E5)
  - **Clothing:** Pink (#EC4899)
  - **Home & Kitchen:** Green (#10B981)
  - **Sports & Outdoors:** Amber (#F59E0B)
  - **Books:** Purple (#8B5CF6)

### Example Placeholders

```
Electronics: https://via.placeholder.com/400x400/4F46E5/ffffff?text=Wireless+Headphones
Clothing: https://via.placeholder.com/400x400/EC4899/ffffff?text=Cotton+T-Shirt
Books: https://via.placeholder.com/400x400/8B5CF6/ffffff?text=Programming+Guide
```

## Editing Product Images

### Update Image

When editing a product:
1. Current image is displayed
2. Choose one of:
   - **Upload new file:** Replaces current image
   - **Enter new URL:** Replaces current image
   - **Keep existing:** Don't change anything

### Image Replacement Behavior

- **Upload new file:**
  - Old uploaded file is automatically deleted
  - New file is saved
  - URL images are not deleted

- **Switch to URL:**
  - Old uploaded file is automatically deleted
  - New URL is saved

- **Keep existing:**
  - Simply don't upload or enter URL
  - Existing image remains unchanged

## Deleting Products

When a product is deleted:
- **Uploaded images:** Automatically deleted from server
- **URL images:** Not affected (external)
- **Placeholders:** Nothing to delete

## File Management

### Storage Structure

```
public/
  uploads/
    products/
      product-1707123456789-123456789.jpg
      product-1707123456790-987654321.png
      ...
```

### Security

- File type validation (images only)
- Size limit enforcement (5MB)
- Unique filenames prevent conflicts
- Directory is writable by application only

### Cleanup

- Images deleted automatically when:
  - Product is deleted
  - Image is replaced during edit
- Orphaned files (if any) should be cleaned manually

## Best Practices

### Image Optimization

**Before Uploading:**
1. Resize to reasonable dimensions (800x800px recommended)
2. Compress images to reduce file size
3. Use appropriate format:
   - **JPG:** Photos, complex images
   - **PNG:** Graphics, transparency needed
   - **WebP:** Modern format, best compression
   - **GIF:** Animations (use sparingly)

### File Organization

- Use consistent naming convention for files before upload
- Keep source files backed up separately
- Document image credits/sources if needed

### Performance

- Optimize images before upload
- Use WebP format when possible
- Consider using CDN for production
- Compress large images

## Troubleshooting

### Upload Fails

**"Only image files are allowed"**
- Check file extension is JPG, PNG, GIF, or WebP
- File might be corrupted

**"File too large"**
- Maximum size is 5MB
- Compress image before uploading
- Use online tools like TinyPNG, Squoosh

**"Error creating product"**
- Check all required fields are filled
- Verify SKU is unique
- Check server logs for details

### Image Not Displaying

**Uploaded image doesn't show:**
- Check file permissions on uploads folder
- Verify image was actually uploaded
- Check browser console for errors
- Ensure `/public/uploads/products/` exists

**URL image doesn't show:**
- Verify URL is accessible
- Check for HTTPS/HTTP mixed content issues
- Ensure URL points to actual image file
- Test URL in browser directly

### Preview Issues

**Preview doesn't appear:**
- Make sure JavaScript is enabled
- Check browser console for errors
- Try refreshing page
- Clear browser cache

## Examples

### Example 1: Upload from Computer

```
1. Product Name: Premium Wireless Mouse
2. SKU: ELE-TEC-025
3. Description: Ergonomic wireless mouse...
4. Price: 34.99
5. Category: Electronics
6. Brand: TechPro
7. Stock: 50
8. Image: [Click "Upload"] → Select "mouse-photo.jpg"
9. Preview appears
10. Click "Create Product"
```

### Example 2: Use Image URL

```
1. Product Name: Running Shoes
2. SKU: SPO-ACT-010
3. Description: Lightweight running shoes...
4. Price: 89.99
5. Category: Sports & Outdoors
6. Brand: ActiveLife
7. Stock: 30
8. Image URL: https://cdn.example.com/shoes/runner-pro.jpg
9. Click "Create Product"
```

### Example 3: Auto Placeholder

```
1. Product Name: Mystery Novel
2. SKU: BOO-REA-005
3. Description: Thrilling mystery story...
4. Price: 14.99
5. Category: Books
6. Brand: ReadMore
7. Stock: 100
8. Image: [Leave blank]
9. Auto-generates: Purple placeholder with "Mystery Novel"
10. Click "Create Product"
```

## API / Technical Details

### Multer Configuration

Located in: `/config/multer.js`

```javascript
{
  destination: 'public/uploads/products',
  filename: 'product-{timestamp}-{random}.{ext}',
  fileSize: 5MB,
  fileFilter: images only
}
```

### Routes

- **Upload on Create:** `POST /admin/products/add` (multipart/form-data)
- **Upload on Edit:** `POST /admin/products/edit/:id` (multipart/form-data)
- **Delete Product:** `POST /admin/products/delete/:id`

### Form Encoding

Form must include: `enctype="multipart/form-data"`

### Field Names

- **File Upload:** `productImage`
- **Image URL:** `imageUrl`

---

## Summary

**Quick Reference:**

| Method | Best For | Pros | Cons |
|--------|----------|------|------|
| **Upload** | Production use | Full control, fast loading | Storage space, 5MB limit |
| **URL** | External images | No storage needed | Depends on external server |
| **Placeholder** | Testing, drafts | Quick, automatic | Not professional |

Choose the method that best fits your needs! 🎨
