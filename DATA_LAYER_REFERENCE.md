# Data Layer Quick Reference

## What is Data Layer?

The data layer is a JavaScript object that stores information about user interactions, page views, and e-commerce events. It enables tracking with Google Analytics, Google Tag Manager, and other analytics platforms.

## How It Works

```
User Action → Data Layer Push → GTM Receives → GA4 Records
```

## Events Tracked

### 1. Product List View
**Trigger:** User views homepage or product listing  
**Event Name:** `view_item_list`

**Data Sent:**
- List name (e.g., "All Products", "Category: Electronics")
- All visible products with:
  - SKU (item_id)
  - Name
  - Brand
  - Category
  - Price
  - Discount

**Example:**
```javascript
{
  event: "view_item_list",
  page_type: "product_list",
  ecommerce: {
    item_list_name: "Category: Electronics",
    items: [
      {
        item_id: "ELE-TEC-001",
        item_name: "Wireless Headphones",
        item_brand: "TechPro",
        item_category: "Electronics",
        price: 79.99,
        quantity: 1,
        index: 0,
        discount: 20.00
      }
    ]
  }
}
```

### 2. Product Detail View
**Trigger:** User views product page  
**Event Name:** `view_item`

**Data Sent:**
- Product SKU
- Product name
- Brand
- Category
- Price
- Original price (if discounted)

**Example:**
```javascript
{
  event: "view_item",
  page_type: "product_detail",
  ecommerce: {
    currency: "USD",
    value: 79.99,
    items: [{
      item_id: "ELE-TEC-001",
      item_name: "Wireless Headphones",
      item_brand: "TechPro",
      item_category: "Electronics",
      price: 79.99,
      quantity: 1,
      discount: 20.00
    }]
  }
}
```

### 3. Add to Cart
**Trigger:** User adds product to cart  
**Event Name:** `add_to_cart`

**Data Sent:**
- Product details
- Quantity added
- Cart value

### 4. View Cart
**Trigger:** User visits cart page  
**Event Name:** `view_cart`

**Data Sent:**
- All cart items
- Total cart value
- Quantities

**Example:**
```javascript
{
  event: "view_cart",
  page_type: "cart",
  ecommerce: {
    currency: "USD",
    value: 159.98,
    items: [
      {
        item_id: "ELE-TEC-001",
        item_name: "Wireless Headphones",
        item_brand: "TechPro",
        item_category: "Electronics",
        price: 79.99,
        quantity: 2
      }
    ]
  }
}
```

### 5. Begin Checkout
**Trigger:** User reaches checkout page  
**Event Name:** `begin_checkout`

**Data Sent:**
- Same as view_cart
- Indicates checkout process started

### 6. Purchase
**Trigger:** Order confirmation page loads  
**Event Name:** `purchase`

**Data Sent:**
- Transaction ID
- Total amount
- All purchased items
- Payment method
- Shipping cost
- Tax

**Example:**
```javascript
{
  event: "purchase",
  page_type: "order_confirmation",
  ecommerce: {
    transaction_id: "65abc123def456",
    currency: "USD",
    value: 159.98,
    shipping: 0,
    tax: 0,
    items: [
      {
        item_id: "ELE-TEC-001",
        item_name: "Wireless Headphones",
        price: 79.99,
        quantity: 2,
        index: 0
      }
    ],
    payment_method: "cash_on_delivery"
  }
}
```

### 7. Search
**Trigger:** User searches for products  
**Event Name:** `search`

**Data Sent:**
- Search term
- Number of results

**Example:**
```javascript
{
  event: "search",
  page_type: "search_results",
  search_term: "headphones",
  search_results: 5
}
```

## Viewing Data Layer in Browser

### Method 1: Console
```javascript
// Open browser console (F12)
console.log(dataLayer);

// View latest event
console.log(dataLayer[dataLayer.length - 1]);
```

### Method 2: GTM Preview
1. Enable GTM Preview mode
2. Browse your site
3. See events in debug panel

### Method 3: Network Tab
1. Open DevTools → Network
2. Filter: `google-analytics` or `gtm`
3. See data being sent

## User Privacy

### What's Tracked
✅ User ID (hashed)  
✅ User type (customer/admin)  
✅ Login status

### What's NOT Tracked
❌ Email addresses  
❌ Full names  
❌ Physical addresses  
❌ Payment details  
❌ Passwords

## Files Reference

### Data Layer Helpers
**Location:** `/helpers/dataLayer.js`

**Functions:**
- `formatProduct()` - Format single product
- `formatProducts()` - Format product array
- `formatCartItems()` - Format cart items
- `getProductListView()` - Product list event
- `getProductDetailView()` - Product detail event
- `getViewCart()` - Cart view event
- `getBeginCheckout()` - Checkout event
- `getPurchase()` - Purchase event
- `getSearch()` - Search event

### Data Layer Partial
**Location:** `/views/partials/datalayer.ejs`

**Purpose:** Initializes data layer and GTM

### Routes with Data Layer

| Route | File | Event |
|-------|------|-------|
| `/` | `/routes/products.js` | `view_item_list` |
| `/product/:id` | `/routes/products.js` | `view_item` |
| `/cart` | `/routes/cart.js` | `view_cart` |
| `/checkout` | `/routes/checkout.js` | `begin_checkout` |
| `/orders/:id` | `/routes/orders.js` | `purchase` |

## Testing Checklist

Test each event:

- [ ] **Homepage** - view_item_list fires
- [ ] **Product Page** - view_item fires with product details
- [ ] **Search** - search event fires with term and results
- [ ] **Add to Cart** - add_to_cart fires (future feature)
- [ ] **Cart Page** - view_cart fires with all items
- [ ] **Checkout** - begin_checkout fires with all items
- [ ] **Order Confirmation** - purchase fires with transaction details

## Common Use Cases

### Track Revenue
```javascript
// Purchase event includes value
ecommerce.value = 159.98
```

### Track Product Performance
```javascript
// View item event for each product
item_id: "ELE-TEC-001"
item_name: "Wireless Headphones"
```

### Track Conversion Funnel
```
view_item_list → view_item → add_to_cart → begin_checkout → purchase
```

### Track Search Behavior
```javascript
// Search event
search_term: "headphones"
search_results: 5
```

## Customization

### Add Custom Parameters

Edit `/helpers/dataLayer.js`:

```javascript
exports.formatProduct = (product, quantity = 1, index = 0) => {
  return {
    item_id: product.sku,
    item_name: product.name,
    // ... existing fields
    
    // Add custom field
    item_custom_field: product.customValue
  };
};
```

### Add Custom Event

```javascript
exports.getCustomEvent = (eventName, params, user = null) => {
  return {
    event: eventName,
    ...params,
    user: exports.formatUser(user),
    timestamp: new Date().toISOString()
  };
};
```

Use in route:
```javascript
const dataLayer = require('../helpers/dataLayer');

const customData = dataLayer.getCustomEvent('newsletter_signup', {
  signup_location: 'footer',
  email_provided: true
}, req.user);
```

## Integration Examples

### Google Analytics 4
1. Events automatically tracked
2. E-commerce metrics calculated
3. Revenue attribution automatic

### Facebook Pixel
Map events:
- `view_item` → `ViewContent`
- `add_to_cart` → `AddToCart`
- `begin_checkout` → `InitiateCheckout`
- `purchase` → `Purchase`

### Custom Analytics
Access data layer:
```javascript
window.dataLayer.forEach(event => {
  if (event.event === 'purchase') {
    // Send to your analytics
    yourAnalytics.track(event);
  }
});
```

## Debugging

### Check Data Layer Exists
```javascript
console.log(window.dataLayer);
// Should show array of events
```

### Verify Event Structure
```javascript
// Check latest event
const latest = dataLayer[dataLayer.length - 1];
console.log(latest);

// Verify required fields
console.log(latest.event);
console.log(latest.ecommerce?.value);
```

### Common Issues

**Data layer undefined:**
- Check `datalayer.ejs` included in `<head>`
- Check for JavaScript errors

**Events not firing:**
- Check route includes `dataLayerData`
- Verify data passed to view

**Wrong values:**
- Check product population in route
- Verify calculations in helper

## Best Practices

1. **Track User Journey:** Every page should push event
2. **Include Product Details:** Always send SKU, name, price
3. **Calculate Values:** Send monetary values as numbers
4. **Privacy First:** Don't send PII
5. **Test Events:** Use GTM preview before production
6. **Monitor Performance:** Check GA4 reports regularly

---

## Quick Commands

**View current data layer:**
```javascript
dataLayer
```

**View last event:**
```javascript
dataLayer[dataLayer.length - 1]
```

**Count events:**
```javascript
dataLayer.length
```

**Filter purchases:**
```javascript
dataLayer.filter(e => e.event === 'purchase')
```

**Calculate total revenue:**
```javascript
dataLayer
  .filter(e => e.event === 'purchase')
  .reduce((sum, e) => sum + (e.ecommerce?.value || 0), 0)
```

---

**Your data layer is fully implemented and ready for analytics!** 📊
