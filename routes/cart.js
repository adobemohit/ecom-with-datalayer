const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const dataLayer = require('../helpers/dataLayer');

// GET Cart
router.get('/', protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate({
        path: 'items.product',
        populate: [
          { path: 'category' },
          { path: 'brand' }
        ]
      });

    if (!cart) {
      cart = { items: [] };
    }

    // Calculate total
    const total = cart.items ? cart.items.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0) : 0;

    // Data layer for cart view
    const dataLayerData = cart.items && cart.items.length > 0
      ? dataLayer.getViewCart(cart.items, req.user)
      : dataLayer.getBaseDataLayer('cart', req.user);

    res.render('cart', {
      cart,
      total,
      user: req.user,
      dataLayerData
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// POST Add to cart
router.post('/add/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const quantity = parseInt(req.body.quantity) || 1;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Not enough stock' });
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        items: []
      });
    }

    // Check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity
      });
    }

    await cart.save();
    res.redirect('/cart');
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server Error' });
  }
});

// POST Update cart item quantity
router.post('/update/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const quantity = parseInt(req.body.quantity);

    if (quantity < 1) {
      return res.status(400).json({ error: 'Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    // Check stock
    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Not enough stock' });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    res.redirect('/cart');
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server Error' });
  }
});

// POST Remove from cart
router.post('/remove/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    await cart.save();
    res.redirect('/cart');
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
