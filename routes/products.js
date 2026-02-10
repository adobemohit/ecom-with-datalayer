const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const Brand = require('../models/Brand');
const { isAuthenticated } = require('../middleware/auth');
const dataLayer = require('../helpers/dataLayer');

// GET Home page
router.get('/', isAuthenticated, async (req, res) => {
  try {
    // Get featured products for homepage
    const featuredProducts = await Product.find({ featured: true })
      .populate('category')
      .populate('brand')
      .limit(8);

    const categories = await Category.find();
    const brands = await Brand.find();

    // Data layer for homepage
    const dataLayerData = dataLayer.getProductListView(featuredProducts, 'Homepage Featured', req.user);

    res.render('home', {
      featuredProducts,
      categories,
      brands,
      user: req.user,
      dataLayerData
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Shop page (all products with filters)
router.get('/shop', isAuthenticated, async (req, res) => {
  try {
    const { category, brand, search, sort } = req.query;
    let query = {};

    // Filter by category
    if (category) {
      const categoryDoc = await Category.findOne({ slug: category });
      if (categoryDoc) {
        query.category = categoryDoc._id;
      }
    }

    // Filter by brand
    if (brand) {
      const brandDoc = await Brand.findOne({ slug: brand });
      if (brandDoc) {
        query.brand = brandDoc._id;
      }
    }

    // Search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort
    let sortOption = {};
    switch (sort) {
      case 'price_asc':
        sortOption = { price: 1 };
        break;
      case 'price_desc':
        sortOption = { price: -1 };
        break;
      case 'name_asc':
        sortOption = { name: 1 };
        break;
      case 'name_desc':
        sortOption = { name: -1 };
        break;
      default:
        sortOption = { createdAt: -1 };
    }

    const products = await Product.find(query)
      .populate('category')
      .populate('brand')
      .sort(sortOption);

    const categories = await Category.find();
    const brands = await Brand.find();

    // Data layer for product list view
    let listName = 'All Products';
    if (category) listName = 'Category: ' + category;
    if (brand) listName = 'Brand: ' + brand;
    if (search) listName = 'Search: ' + search;

    const dataLayerData = search 
      ? dataLayer.getSearch(search, products.length, req.user)
      : dataLayer.getProductListView(products, listName, req.user);

    res.render('shop', {
      products,
      categories,
      brands,
      user: req.user,
      filters: { category, brand, search, sort },
      dataLayerData
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Single product
router.get('/product/:id', isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category')
      .populate('brand');

    if (!product) {
      return res.status(404).send('Product not found');
    }

    // Get related products from same category
    const relatedProducts = await Product.find({
      category: product.category._id,
      _id: { $ne: product._id }
    })
      .limit(4)
      .populate('category')
      .populate('brand');

    // Data layer for product detail view
    const dataLayerData = dataLayer.getProductDetailView(product, req.user);

    res.render('product', {
      product,
      relatedProducts,
      user: req.user,
      dataLayerData
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
