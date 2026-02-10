const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const dataLayer = require('../helpers/dataLayer');

// GET Checkout page
router.get('/', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id })
      .populate({
        path: 'items.product',
        populate: [
          { path: 'category' },
          { path: 'brand' }
        ]
      });

    if (!cart || cart.items.length === 0) {
      return res.redirect('/cart');
    }

    // Calculate total
    const total = cart.items.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);

    // Data layer for checkout
    const dataLayerData = dataLayer.getBeginCheckout(cart.items, req.user);

    res.render('checkout', {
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

// POST Process checkout
router.post('/process', protect, async (req, res) => {
  try {
    const { street, city, state, zipCode, country, paymentMethod } = req.body;

    // Validation
    if (!street || !city || !state || !zipCode || !country) {
      return res.status(400).send('Please fill in all address fields');
    }

    // Get cart
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).send('Cart is empty');
    }

    // Check stock for all items
    for (const item of cart.items) {
      if (item.product.stock < item.quantity) {
        return res.status(400).send(`Not enough stock for ${item.product.name}`);
      }
    }

    // Calculate total
    const totalAmount = cart.items.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);

    // Create order items
    const orderItems = cart.items.map(item => ({
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    // Create order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      shippingAddress: {
        street,
        city,
        state,
        zipCode,
        country
      },
      paymentMethod: paymentMethod || 'cash_on_delivery'
    });

    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity }
      });
    }

    // Clear cart
    await Cart.findByIdAndDelete(cart._id);

    res.redirect(`/orders/${order._id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
