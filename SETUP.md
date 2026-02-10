# E-Commerce Setup Instructions

## Prerequisites

You need MongoDB installed on your system. If you don't have it:

### Install MongoDB on macOS:
```bash
brew tap mongodb/brew
brew install mongodb-community
```

### Start MongoDB:
```bash
# Start MongoDB as a service (recommended)
brew services start mongodb-community

# OR start MongoDB manually
mongod --config /opt/homebrew/etc/mongod.conf
```

### Verify MongoDB is running:
```bash
mongosh
# If it connects, MongoDB is running!
# Type 'exit' to quit mongosh
```

## Setup Steps

1. **Install Dependencies** (Already done ✓)
```bash
npm install
```

2. **Make sure MongoDB is running** (See above)

3. **Seed the Database**
```bash
npm run seed
```

You should see output like:
```
MongoDB Connected...
Cleared existing data...
Created test user...
Created categories...
Created brands...
Created 50 products...
Database seeded successfully!

Test User Credentials:
Email: test@example.com
Password: password123
```

4. **Start the Development Server**
```bash
npm run dev
```

Or for production:
```bash
npm start
```

5. **Open your browser**
Navigate to: http://localhost:3000

## Troubleshooting

### MongoDB connection error:
- Make sure MongoDB is installed and running
- Check if it's running on the default port (27017)
- Try: `brew services list` to see if mongodb-community is running

### Port 3000 already in use:
- Change the PORT in `.env` file to another port like 3001
- Or kill the process using port 3000

### Need to reset the database:
```bash
npm run seed
```
This will clear all existing data and create fresh dummy data.

## Quick Start (After MongoDB is running)

```bash
# Seed database
npm run seed

# Start server
npm run dev

# Open browser to http://localhost:3000
```

## Login Credentials

**Regular User:**
- Email: test@example.com
- Password: password123

**Admin User:**
- Email: admin@example.com
- Password: admin123
- Admin Panel: http://localhost:3000/admin

## Pages Available

- **Homepage:** http://localhost:3000/
- **Shop:** http://localhost:3000/shop
- **About:** http://localhost:3000/about
- **Contact:** http://localhost:3000/contact
- **Admin:** http://localhost:3000/admin

Enjoy shopping! 🛍️
