/**
 * Data Layer Helper Functions
 * For Google Analytics 4 and Google Tag Manager tracking
 */

/**
 * Format product for data layer
 */
exports.formatProduct = (product, quantity = 1, index = 0) => {
  return {
    item_id: product.sku || product._id.toString(),
    item_name: product.name,
    item_brand: product.brand?.name || 'Unknown',
    item_category: product.category?.name || 'Uncategorized',
    price: parseFloat(product.price),
    quantity: quantity,
    index: index,
    discount: product.originalPrice ? parseFloat((product.originalPrice - product.price).toFixed(2)) : 0,
    item_variant: product.featured ? 'Featured' : 'Standard'
  };
};

/**
 * Format multiple products for data layer
 */
exports.formatProducts = (products) => {
  return products.map((product, index) => 
    exports.formatProduct(product, 1, index)
  );
};

/**
 * Format cart items for data layer
 */
exports.formatCartItems = (cartItems) => {
  return cartItems.map((item, index) => ({
    item_id: item.product.sku || item.product._id.toString(),
    item_name: item.product.name,
    item_brand: item.product.brand?.name || 'Unknown',
    item_category: item.product.category?.name || 'Uncategorized',
    price: parseFloat(item.product.price),
    quantity: item.quantity,
    index: index,
    discount: item.product.originalPrice ? parseFloat((item.product.originalPrice - item.product.price).toFixed(2)) : 0
  }));
};

/**
 * Calculate cart totals
 */
exports.calculateCartValue = (cartItems) => {
  return cartItems.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);
};

/**
 * Format user info for data layer (privacy-safe)
 */
exports.formatUser = (user) => {
  if (!user) return null;
  
  return {
    user_id: user._id.toString(),
    user_type: user.isAdmin ? 'admin' : 'customer',
    logged_in: true
  };
};

/**
 * Base page data layer
 */
exports.getBaseDataLayer = (pageType, user = null) => {
  return {
    event: 'page_view',
    page_type: pageType,
    user: exports.formatUser(user),
    timestamp: new Date().toISOString()
  };
};

/**
 * Product list view event
 */
exports.getProductListView = (products, listName, user = null) => {
  return {
    event: 'view_item_list',
    page_type: 'product_list',
    ecommerce: {
      item_list_name: listName,
      items: exports.formatProducts(products)
    },
    user: exports.formatUser(user)
  };
};

/**
 * Product detail view event
 */
exports.getProductDetailView = (product, user = null) => {
  return {
    event: 'view_item',
    page_type: 'product_detail',
    ecommerce: {
      currency: 'USD',
      value: parseFloat(product.price),
      items: [exports.formatProduct(product)]
    },
    user: exports.formatUser(user)
  };
};

/**
 * Add to cart event
 */
exports.getAddToCart = (product, quantity, user = null) => {
  return {
    event: 'add_to_cart',
    ecommerce: {
      currency: 'USD',
      value: parseFloat(product.price) * quantity,
      items: [exports.formatProduct(product, quantity)]
    },
    user: exports.formatUser(user)
  };
};

/**
 * View cart event
 */
exports.getViewCart = (cartItems, user = null) => {
  return {
    event: 'view_cart',
    page_type: 'cart',
    ecommerce: {
      currency: 'USD',
      value: exports.calculateCartValue(cartItems),
      items: exports.formatCartItems(cartItems)
    },
    user: exports.formatUser(user)
  };
};

/**
 * Begin checkout event
 */
exports.getBeginCheckout = (cartItems, user = null) => {
  return {
    event: 'begin_checkout',
    page_type: 'checkout',
    ecommerce: {
      currency: 'USD',
      value: exports.calculateCartValue(cartItems),
      items: exports.formatCartItems(cartItems)
    },
    user: exports.formatUser(user)
  };
};

/**
 * Purchase event
 */
exports.getPurchase = (order, user = null) => {
  const items = order.items.map((item, index) => ({
    item_id: item.product?.sku || item.product?._id?.toString() || 'unknown',
    item_name: item.name,
    price: parseFloat(item.price),
    quantity: item.quantity,
    index: index
  }));

  return {
    event: 'purchase',
    page_type: 'order_confirmation',
    ecommerce: {
      transaction_id: order._id.toString(),
      currency: 'USD',
      value: parseFloat(order.totalAmount),
      shipping: 0, // Free shipping
      tax: 0,
      items: items,
      payment_method: order.paymentMethod
    },
    user: exports.formatUser(user)
  };
};

/**
 * Search event
 */
exports.getSearch = (searchTerm, resultCount, user = null) => {
  return {
    event: 'search',
    page_type: 'search_results',
    search_term: searchTerm,
    search_results: resultCount,
    user: exports.formatUser(user)
  };
};
