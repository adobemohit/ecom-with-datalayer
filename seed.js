require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Brand = require('./models/Brand');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Brand.deleteMany();

    console.log('Cleared existing data...');

    // Create test user
    const testUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      phone: '1234567890',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      isAdmin: false
    });

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      phone: '0987654321',
      address: {
        street: '456 Admin Ave',
        city: 'New York',
        state: 'NY',
        zipCode: '10002',
        country: 'USA'
      },
      isAdmin: true
    });

    console.log('Created test user and admin user...');

    // Create categories
    const categories = await Category.insertMany([
      {
        name: 'Electronics',
        description: 'Electronic devices and gadgets',
        slug: 'electronics'
      },
      {
        name: 'Clothing',
        description: 'Fashion and apparel',
        slug: 'clothing'
      },
      {
        name: 'Home & Kitchen',
        description: 'Home appliances and kitchen items',
        slug: 'home-kitchen'
      },
      {
        name: 'Sports & Outdoors',
        description: 'Sports equipment and outdoor gear',
        slug: 'sports-outdoors'
      },
      {
        name: 'Books',
        description: 'Books and literature',
        slug: 'books'
      }
    ]);

    console.log('Created categories...');

    // Create brands
    const brands = await Brand.insertMany([
      {
        name: 'TechPro',
        description: 'Premium electronics brand',
        slug: 'techpro'
      },
      {
        name: 'StyleHub',
        description: 'Modern fashion brand',
        slug: 'stylehub'
      },
      {
        name: 'HomeEssentials',
        description: 'Quality home products',
        slug: 'homeessentials'
      },
      {
        name: 'ActiveLife',
        description: 'Sports and fitness brand',
        slug: 'activelife'
      },
      {
        name: 'ReadMore',
        description: 'Book publisher and distributor',
        slug: 'readmore'
      }
    ]);

    console.log('Created brands...');

    // Create 50 products
    const products = [];

    // Electronics products (10)
    const electronicsProducts = [
      { name: 'Wireless Bluetooth Headphones', description: 'High-quality wireless headphones with noise cancellation', price: 79.99, originalPrice: 99.99 },
      { name: 'Smart Watch Pro', description: 'Feature-rich smartwatch with health tracking', price: 199.99, originalPrice: 249.99 },
      { name: 'Portable Bluetooth Speaker', description: 'Waterproof speaker with 12-hour battery life', price: 49.99, originalPrice: 69.99 },
      { name: '4K Action Camera', description: 'Compact action camera with image stabilization', price: 149.99, originalPrice: 199.99 },
      { name: 'Wireless Charging Pad', description: 'Fast wireless charger for all Qi-enabled devices', price: 29.99, originalPrice: 39.99 },
      { name: 'USB-C Hub Adapter', description: '7-in-1 USB-C hub with HDMI and card readers', price: 39.99, originalPrice: 49.99 },
      { name: 'LED Desk Lamp', description: 'Adjustable LED lamp with touch controls', price: 34.99, originalPrice: 44.99 },
      { name: 'Webcam HD 1080p', description: 'High-definition webcam with built-in microphone', price: 59.99, originalPrice: 79.99 },
      { name: 'Mechanical Keyboard RGB', description: 'Gaming keyboard with customizable RGB lighting', price: 89.99, originalPrice: 119.99 },
      { name: 'Wireless Mouse Ergonomic', description: 'Comfortable wireless mouse with precision tracking', price: 24.99, originalPrice: 34.99 }
    ];

    // Clothing products (10)
    const clothingProducts = [
      { name: 'Classic Cotton T-Shirt', description: 'Comfortable cotton t-shirt in various colors', price: 19.99, originalPrice: 29.99 },
      { name: 'Slim Fit Jeans', description: 'Stylish slim fit denim jeans', price: 49.99, originalPrice: 69.99 },
      { name: 'Hooded Sweatshirt', description: 'Warm and cozy pullover hoodie', price: 39.99, originalPrice: 54.99 },
      { name: 'Running Shorts', description: 'Lightweight athletic shorts with pockets', price: 24.99, originalPrice: 34.99 },
      { name: 'Winter Jacket', description: 'Insulated winter jacket with hood', price: 89.99, originalPrice: 129.99 },
      { name: 'Casual Sneakers', description: 'Comfortable everyday sneakers', price: 59.99, originalPrice: 79.99 },
      { name: 'Baseball Cap', description: 'Adjustable baseball cap with embroidered logo', price: 14.99, originalPrice: 19.99 },
      { name: 'Leather Belt', description: 'Genuine leather belt with metal buckle', price: 29.99, originalPrice: 39.99 },
      { name: 'Cotton Socks (3-Pack)', description: 'Comfortable cotton socks bundle', price: 12.99, originalPrice: 17.99 },
      { name: 'Denim Jacket', description: 'Classic denim jacket with button closure', price: 69.99, originalPrice: 89.99 }
    ];

    // Home & Kitchen products (10)
    const homeKitchenProducts = [
      { name: 'Stainless Steel Cookware Set', description: '10-piece non-stick cookware set', price: 129.99, originalPrice: 179.99 },
      { name: 'Coffee Maker Machine', description: 'Programmable coffee maker with timer', price: 79.99, originalPrice: 99.99 },
      { name: 'Blender Pro 1000W', description: 'Powerful blender for smoothies and more', price: 89.99, originalPrice: 119.99 },
      { name: 'Knife Set Professional', description: '8-piece chef knife set with block', price: 99.99, originalPrice: 139.99 },
      { name: 'Bed Sheet Set Queen', description: 'Soft microfiber bed sheet set', price: 34.99, originalPrice: 49.99 },
      { name: 'Memory Foam Pillow', description: 'Ergonomic memory foam pillow (2-pack)', price: 44.99, originalPrice: 59.99 },
      { name: 'Vacuum Cleaner Cordless', description: 'Lightweight cordless vacuum cleaner', price: 149.99, originalPrice: 199.99 },
      { name: 'Air Purifier HEPA', description: 'Air purifier with true HEPA filter', price: 119.99, originalPrice: 159.99 },
      { name: 'Table Lamp Modern', description: 'Contemporary table lamp with LED bulb', price: 39.99, originalPrice: 54.99 },
      { name: 'Wall Clock Decorative', description: 'Silent wall clock with wooden frame', price: 24.99, originalPrice: 34.99 }
    ];

    // Sports & Outdoors products (10)
    const sportsProducts = [
      { name: 'Yoga Mat Premium', description: 'Non-slip yoga mat with carrying strap', price: 29.99, originalPrice: 39.99 },
      { name: 'Dumbbell Set Adjustable', description: 'Adjustable dumbbells 5-25 lbs', price: 149.99, originalPrice: 199.99 },
      { name: 'Resistance Bands Set', description: '5-piece resistance bands with handles', price: 19.99, originalPrice: 29.99 },
      { name: 'Jump Rope Speed', description: 'Professional speed jump rope', price: 14.99, originalPrice: 19.99 },
      { name: 'Water Bottle Insulated', description: '32oz stainless steel water bottle', price: 24.99, originalPrice: 34.99 },
      { name: 'Camping Tent 4-Person', description: 'Waterproof camping tent for 4 people', price: 119.99, originalPrice: 159.99 },
      { name: 'Hiking Backpack 50L', description: 'Durable hiking backpack with rain cover', price: 79.99, originalPrice: 99.99 },
      { name: 'Sleeping Bag Cold Weather', description: 'Insulated sleeping bag for cold weather', price: 59.99, originalPrice: 79.99 },
      { name: 'Bike Helmet Adult', description: 'Lightweight bike helmet with adjustable fit', price: 39.99, originalPrice: 54.99 },
      { name: 'Foam Roller Massage', description: 'High-density foam roller for muscle recovery', price: 19.99, originalPrice: 29.99 }
    ];

    // Books products (10)
    const bookProducts = [
      { name: 'The Art of Programming', description: 'Comprehensive guide to modern programming', price: 34.99, originalPrice: 44.99 },
      { name: 'Digital Marketing Mastery', description: 'Learn digital marketing strategies', price: 29.99, originalPrice: 39.99 },
      { name: 'Fiction: The Lost Kingdom', description: 'Epic fantasy adventure novel', price: 14.99, originalPrice: 19.99 },
      { name: 'Cooking Made Simple', description: 'Easy recipes for everyday cooking', price: 24.99, originalPrice: 34.99 },
      { name: 'Mindfulness & Meditation', description: 'Guide to mindful living', price: 16.99, originalPrice: 22.99 },
      { name: 'Business Strategy Handbook', description: 'Modern business strategy techniques', price: 39.99, originalPrice: 49.99 },
      { name: 'Photography Basics', description: 'Learn photography from scratch', price: 27.99, originalPrice: 37.99 },
      { name: 'Fitness Training Guide', description: 'Complete fitness and nutrition guide', price: 21.99, originalPrice: 29.99 },
      { name: 'History of Innovation', description: 'Stories of world-changing innovations', price: 32.99, originalPrice: 42.99 },
      { name: 'Mystery: Dark Waters', description: 'Thrilling mystery novel', price: 12.99, originalPrice: 17.99 }
    ];

    // Placeholder image colors by category
    const categoryColors = {
      'Electronics': '4F46E5',      // Indigo
      'Clothing': 'EC4899',          // Pink
      'Home & Kitchen': '10B981',    // Green
      'Sports & Outdoors': 'F59E0B', // Amber
      'Books': '8B5CF6'              // Purple
    };

    // Helper function to generate SKU
    let skuCounter = 1;
    const generateSKU = (categoryName, brandName) => {
      const catPrefix = categoryName.substring(0, 3).toUpperCase();
      const brandPrefix = brandName.substring(0, 3).toUpperCase();
      const number = String(skuCounter++).padStart(3, '0');
      return `${catPrefix}-${brandPrefix}-${number}`;
    };

    // Helper function to create products
    const createProducts = (productList, category, brand) => {
      return productList.map(p => {
        const sku = generateSKU(category.name, brand.name);
        const color = categoryColors[category.name] || '6366f1';
        const productName = encodeURIComponent(p.name);
        const placeholderImage = `https://via.placeholder.com/400x400/${color}/ffffff?text=${productName}`;
        
        return {
          ...p,
          sku,
          category: category._id,
          brand: brand._id,
          stock: Math.floor(Math.random() * 100) + 20,
          inStock: true,
          image: placeholderImage,
          rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
          reviews: Math.floor(Math.random() * 500) + 10,
          featured: Math.random() > 0.7
        };
      });
    };

    // Add all products
    products.push(...createProducts(electronicsProducts, categories[0], brands[0]));
    products.push(...createProducts(clothingProducts, categories[1], brands[1]));
    products.push(...createProducts(homeKitchenProducts, categories[2], brands[2]));
    products.push(...createProducts(sportsProducts, categories[3], brands[3]));
    products.push(...createProducts(bookProducts, categories[4], brands[4]));

    await Product.insertMany(products);

    console.log('Created 50 products...');
    console.log('Database seeded successfully!');
    console.log('\n=== Login Credentials ===');
    console.log('\nTest User:');
    console.log('Email: test@example.com');
    console.log('Password: password123');
    console.log('\nAdmin User:');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    console.log('\nAdmin Panel: http://localhost:3000/admin');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

connectDB().then(seedDatabase);
