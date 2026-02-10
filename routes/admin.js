const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const Brand = require('../models/Brand');
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../config/multer');
const fs = require('fs');
const path = require('path');

// Apply admin protection to all routes
router.use(protect);
router.use(adminOnly);

// GET Admin Dashboard
router.get('/', async (req, res) => {
  try {
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();
    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    // Filter out orders with deleted users
    const validOrders = recentOrders.filter(order => order.user);

    res.render('admin/dashboard', {
      user: req.user,
      productCount,
      orderCount,
      recentOrders: validOrders,
      dataLayerData: { 
        event: 'page_view', 
        page_type: 'admin_dashboard',
        user: { user_id: req.user._id.toString(), user_type: 'admin' }
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Products List
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find()
      .populate('category')
      .populate('brand')
      .sort({ createdAt: -1 });

    res.render('admin/products', {
      user: req.user,
      products,
      dataLayerData: null
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Add Product Form
router.get('/products/add', async (req, res) => {
  try {
    const categories = await Category.find();
    const brands = await Brand.find();

    res.render('admin/product-form', {
      user: req.user,
      categories,
      brands,
      product: null,
      error: null,
      dataLayerData: null
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// POST Add Product
router.post('/products/add', upload.single('productImage'), async (req, res) => {
  try {
    const {
      name,
      sku,
      description,
      price,
      originalPrice,
      category,
      brand,
      stock,
      imageUrl,
      featured
    } = req.body;

    const categories = await Category.find();
    const brands = await Brand.find();

    // Validation
    if (!name || !sku || !description || !price || !category || !brand || stock === undefined) {
      // Delete uploaded file if validation fails
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.render('admin/product-form', {
        user: req.user,
        categories,
        brands,
        product: null,
        error: 'Please fill in all required fields (Name, SKU, Description, Price, Category, Brand, Stock)',
        dataLayerData: null
      });
    }

    // Determine image path
    let imagePath;
    if (req.file) {
      // Use uploaded file
      imagePath = '/uploads/products/' + req.file.filename;
    } else if (imageUrl) {
      // Use provided URL
      imagePath = imageUrl;
    } else {
      // Use placeholder
      imagePath = 'https://via.placeholder.com/400x400/4F46E5/ffffff?text=' + encodeURIComponent(name);
    }

    // Create product
    await Product.create({
      name,
      sku: sku.toUpperCase(),
      description,
      price: parseFloat(price),
      originalPrice: originalPrice ? parseFloat(originalPrice) : null,
      category,
      brand,
      stock: parseInt(stock),
      inStock: parseInt(stock) > 0,
      image: imagePath,
      featured: featured === 'on',
      rating: 0,
      reviews: 0
    });

    res.redirect('/admin/products');
  } catch (error) {
    console.error(error);
    // Delete uploaded file if error occurs
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    const categories = await Category.find();
    const brands = await Brand.find();
    res.render('admin/product-form', {
      user: req.user,
      categories,
      brands,
      product: null,
      error: error.code === 11000 ? 'SKU already exists' : 'Error creating product',
      dataLayerData: null
    });
  }
});

// GET Edit Product Form
router.get('/products/edit/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const categories = await Category.find();
    const brands = await Brand.find();

    if (!product) {
      return res.status(404).send('Product not found');
    }

    res.render('admin/product-form', {
      user: req.user,
      categories,
      brands,
      product,
      error: null,
      dataLayerData: null
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// POST Edit Product
router.post('/products/edit/:id', upload.single('productImage'), async (req, res) => {
  try {
    const {
      name,
      sku,
      description,
      price,
      originalPrice,
      category,
      brand,
      stock,
      imageUrl,
      featured
    } = req.body;

    const product = await Product.findById(req.params.id);
    
    if (!product) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(404).send('Product not found');
    }

    // Validation
    if (!name || !sku || !description || !price || !category || !brand || stock === undefined) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      const categories = await Category.find();
      const brands = await Brand.find();
      return res.render('admin/product-form', {
        user: req.user,
        categories,
        brands,
        product,
        error: 'Please fill in all required fields',
        dataLayerData: null
      });
    }

    // Handle image update
    let imagePath = product.image;
    if (req.file) {
      // Delete old image if it's a local file
      if (product.image && product.image.startsWith('/uploads/')) {
        const oldImagePath = path.join(__dirname, '..', 'public', product.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      imagePath = '/uploads/products/' + req.file.filename;
    } else if (imageUrl) {
      // Delete old image if switching to URL
      if (product.image && product.image.startsWith('/uploads/')) {
        const oldImagePath = path.join(__dirname, '..', 'public', product.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      imagePath = imageUrl;
    }

    // Update product
    product.name = name;
    product.sku = sku.toUpperCase();
    product.description = description;
    product.price = parseFloat(price);
    product.originalPrice = originalPrice ? parseFloat(originalPrice) : null;
    product.category = category;
    product.brand = brand;
    product.stock = parseInt(stock);
    product.inStock = parseInt(stock) > 0;
    product.image = imagePath;
    product.featured = featured === 'on';

    await product.save();

    res.redirect('/admin/products');
  } catch (error) {
    console.error(error);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    const categories = await Category.find();
    const brands = await Brand.find();
    const product = await Product.findById(req.params.id);
    res.render('admin/product-form', {
      user: req.user,
      categories,
      brands,
      product,
      error: error.code === 11000 ? 'SKU already exists' : 'Error updating product',
      dataLayerData: null
    });
  }
});

// POST Delete Product
router.post('/products/delete/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).send('Product not found');
    }

    // Delete product image if it's a local file
    if (product.image && product.image.startsWith('/uploads/')) {
      const imagePath = path.join(__dirname, '..', 'public', product.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Product.findByIdAndDelete(req.params.id);

    res.redirect('/admin/products');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Categories Management
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });

    res.render('admin/categories', {
      user: req.user,
      categories,
      error: null,
      dataLayerData: null
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// POST Add Category
router.post('/categories/add', async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      const categories = await Category.find().sort({ name: 1 });
      return res.render('admin/categories', {
        user: req.user,
        categories,
        error: 'Category name is required',
        dataLayerData: null
      });
    }

    const slug = name.toLowerCase().replace(/\s+/g, '-');

    await Category.create({
      name,
      description,
      slug
    });

    res.redirect('/admin/categories');
  } catch (error) {
    console.error(error);
    const categories = await Category.find().sort({ name: 1 });
    res.render('admin/categories', {
      user: req.user,
      categories,
      error: 'Error creating category',
      dataLayerData: null
    });
  }
});

// POST Delete Category
router.post('/categories/delete/:id', async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.redirect('/admin/categories');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Brands Management
router.get('/brands', async (req, res) => {
  try {
    const brands = await Brand.find().sort({ name: 1 });

    res.render('admin/brands', {
      user: req.user,
      brands,
      error: null,
      dataLayerData: null
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// POST Add Brand
router.post('/brands/add', async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      const brands = await Brand.find().sort({ name: 1 });
      return res.render('admin/brands', {
        user: req.user,
        brands,
        error: 'Brand name is required',
        dataLayerData: null
      });
    }

    const slug = name.toLowerCase().replace(/\s+/g, '-');

    await Brand.create({
      name,
      description,
      slug
    });

    res.redirect('/admin/brands');
  } catch (error) {
    console.error(error);
    const brands = await Brand.find().sort({ name: 1 });
    res.render('admin/brands', {
      user: req.user,
      brands,
      error: 'Error creating brand',
      dataLayerData: null
    });
  }
});

// POST Delete Brand
router.post('/brands/delete/:id', async (req, res) => {
  try {
    await Brand.findByIdAndDelete(req.params.id);
    res.redirect('/admin/brands');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
