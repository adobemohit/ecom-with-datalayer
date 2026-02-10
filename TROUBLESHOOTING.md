# Troubleshooting Guide

## Common Issues and Solutions

### 1. Data Layer Not Defined Error

**Error:**
```
Uncaught ReferenceError: dataLayer is not defined
```

**Cause:**
The dataLayer variable isn't initialized before use.

**Solution:**
✅ **Fixed!** The data layer now:
- Initializes automatically on every page
- Falls back to basic page view if no specific data
- Always defines `window.dataLayer` before pushing events

**Verify Fix:**
```javascript
// Open browser console
console.log(window.dataLayer);
// Should show array, not undefined
```

---

### 2. Admin Dashboard Error: "Cannot read properties of null (reading 'name')"

**Error:**
```
TypeError: Cannot read properties of null (reading 'name')
at dashboard.ejs:69
```

**Cause:**
Orders exist in database that reference deleted users.

**Solution:**
✅ **Fixed!** The admin dashboard now:
- Filters out orders with deleted users
- Shows "Deleted User" for any orders where user is null
- Prevents the error from occurring

**Manual Fix (if needed):**
Re-seed the database to ensure all orders have valid users:
```bash
npm run seed
```

---

### 2. Image Upload Directory Not Found

**Error:**
```
ENOENT: no such file or directory 'public/uploads/products'
```

**Solution:**
```bash
mkdir -p public/uploads/products
chmod 755 public/uploads
```

---

### 3. Duplicate SKU Error

**Error:**
```
Error: SKU already exists
```

**Cause:**
Trying to create/update product with SKU that already exists.

**Solution:**
- Use a different unique SKU
- Check existing products in admin panel
- Delete the product with duplicate SKU if it's a test product

---

### 4. MongoDB Connection Failed

**Error:**
```
MongoServerError: connect ECONNREFUSED
```

**Solution:**

**macOS:**
```bash
# Start MongoDB
brew services start mongodb-community

# Or start manually
mongod --config /opt/homebrew/etc/mongod.conf
```

**Verify MongoDB is running:**
```bash
mongosh
# If it connects, MongoDB is running
```

---

### 5. Image Not Displaying

**Problem:** Uploaded images don't show on product pages

**Checks:**
1. Verify file exists:
   ```bash
   ls -la public/uploads/products/
   ```

2. Check file permissions:
   ```bash
   chmod 644 public/uploads/products/*
   ```

3. Verify path in database:
   - Should be: `/uploads/products/filename.jpg`
   - Not: `public/uploads/products/filename.jpg`

4. Check Express static middleware in `server.js`:
   ```javascript
   app.use(express.static(path.join(__dirname, 'public')));
   ```

---

### 6. File Upload Size Limit Error

**Error:**
```
File too large
```

**Solution:**
Images must be under 5MB. To compress:
- Use online tools: TinyPNG, Squoosh
- Resize to 800x800px before uploading
- Convert to WebP format for better compression

---

### 7. Admin Panel Access Denied

**Error:**
```
Access denied. Admin only.
```

**Cause:**
User account doesn't have admin privileges.

**Solution:**

**Option 1: Use admin account (after seeding):**
- Email: admin@example.com
- Password: admin123

**Option 2: Make existing user admin:**
```javascript
// In MongoDB shell or script
db.users.updateOne(
  { email: "youruser@example.com" },
  { $set: { isAdmin: true } }
)
```

**Option 3: Re-seed database:**
```bash
npm run seed
```

---

### 8. Products Missing After Update

**Problem:** After adding SKU field, products don't show up

**Cause:**
Old products don't have SKU field (now required)

**Solution:**
```bash
npm run seed
```

This creates fresh products with all required fields.

---

### 9. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**

**Option 1: Kill process using port 3000:**
```bash
lsof -ti:3000 | xargs kill -9
```

**Option 2: Use different port:**
Edit `.env` file:
```
PORT=3001
```

---

### 10. Session/Cookie Issues

**Problem:** Keep getting logged out or can't login

**Solutions:**

1. Clear browser cookies for localhost
2. Check `.env` has proper secrets:
   ```
   JWT_SECRET=your_secret_key_here
   SESSION_SECRET=your_session_secret_here
   ```
3. Restart the server
4. Try incognito/private browsing

---

## Database Issues

### Reset Database

If database is corrupted or has bad data:

```bash
# Option 1: Drop database in MongoDB shell
mongosh
use ecommerce
db.dropDatabase()
exit

# Option 2: Use seed script (automatically clears data)
npm run seed
```

### Check Database Contents

```bash
mongosh
use ecommerce

# Count documents
db.products.countDocuments()
db.users.countDocuments()
db.orders.countDocuments()

# Find all products
db.products.find().pretty()

# Find admin users
db.users.find({ isAdmin: true })
```

---

## Development Issues

### Nodemon Not Restarting

**Solution:**
```bash
# Kill nodemon
killall node

# Restart
npm run dev
```

### Dependencies Out of Sync

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### EJS Template Errors

**Common causes:**
1. Missing closing tags
2. Undefined variables
3. Null/undefined values

**Debug:**
Add to template:
```ejs
<% console.log('Debug:', variableName) %>
```

---

## Production Deployment

### Environment Variables

Make sure these are set:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Strong random string
- `SESSION_SECRET` - Strong random string
- `NODE_ENV` - Set to "production"
- `PORT` - Port number (default 3000)

### File Uploads in Production

Consider:
1. Use cloud storage (AWS S3, Cloudinary)
2. Implement CDN for faster delivery
3. Add image optimization pipeline
4. Backup uploaded images regularly

---

## Getting Help

### Check Logs

Server logs show detailed errors:
```bash
npm run dev
# Watch console output
```

### Enable Debug Mode

Add to code:
```javascript
console.log('Debug info:', variable);
```

### Common Log Locations

- Server errors: Terminal/console output
- MongoDB errors: MongoDB log file
- Browser errors: Browser DevTools console

---

## Quick Fixes

### Start Fresh

Complete reset:
```bash
# Stop server (Ctrl+C)

# Drop database
mongosh
use ecommerce
db.dropDatabase()
exit

# Remove node_modules
rm -rf node_modules package-lock.json

# Clean install
npm install

# Seed database
npm run seed

# Start server
npm run dev
```

### Verify Setup

Quick test:
1. Visit http://localhost:3000
2. Login as admin (admin@example.com / admin123)
3. Go to /admin
4. Try adding a product
5. Upload an image
6. View product on store

If all steps work, setup is correct!

---

## Error Codes Reference

| Error Code | Meaning | Common Fix |
|------------|---------|------------|
| EADDRINUSE | Port in use | Kill process or change port |
| ECONNREFUSED | MongoDB not running | Start MongoDB |
| ENOENT | File not found | Check path, create directory |
| EACCES | Permission denied | Check file permissions |
| 11000 | Duplicate key (MongoDB) | Use unique value (e.g., SKU) |
| 404 | Page not found | Check route definitions |
| 500 | Server error | Check server logs |

---

## Prevention Tips

1. **Always seed after model changes:**
   ```bash
   npm run seed
   ```

2. **Keep MongoDB running:**
   ```bash
   brew services start mongodb-community
   ```

3. **Check file permissions:**
   ```bash
   chmod 755 public/uploads
   ```

4. **Use unique SKUs:**
   Follow format: `CAT-BRA-001`

5. **Backup uploaded images:**
   ```bash
   cp -r public/uploads ~/backups/
   ```

6. **Monitor disk space:**
   Images can accumulate over time

---

## Still Having Issues?

1. Check error message carefully
2. Search error in this guide
3. Check server console logs
4. Verify MongoDB is running
5. Try re-seeding database
6. Check file permissions
7. Restart server

**Last Resort:**
```bash
# Complete fresh start
rm -rf node_modules
npm install
npm run seed
npm run dev
```

---

## Useful Commands

```bash
# Check MongoDB status
brew services list | grep mongodb

# View MongoDB logs
tail -f /opt/homebrew/var/log/mongodb/mongo.log

# Check port usage
lsof -i :3000

# Find process by name
ps aux | grep node

# Check disk space
df -h

# View uploaded images
ls -lh public/uploads/products/

# Count files in uploads
ls public/uploads/products/ | wc -l
```

Happy coding! 🚀
