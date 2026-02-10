const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');
const dataLayer = require('../helpers/dataLayer');

// GET All orders for user
router.get('/', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort({ createdAt: -1 });

    // Data layer for orders list
    const dataLayerData = dataLayer.getBaseDataLayer('orders_list', req.user);

    res.render('orders', {
      orders,
      user: req.user,
      dataLayerData
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Single order
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product')
      .populate('user');

    if (!order) {
      return res.status(404).send('Order not found');
    }

    // Make sure order belongs to user
    if (order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).send('Not authorized');
    }

    // Data layer for purchase event (order confirmation)
    const dataLayerData = dataLayer.getPurchase(order, req.user);

    res.render('order-detail', {
      order,
      user: req.user,
      dataLayerData
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
