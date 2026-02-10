# Analytics & Data Layer Setup Guide

## Overview

Your e-commerce platform now has a comprehensive **data layer** implementation that tracks user behavior, product interactions, and e-commerce transactions.

The data layer is compatible with:
- **Google Analytics 4 (GA4)**
- **Google Tag Manager (GTM)**
- **Facebook Pixel**
- **Other analytics platforms**

## What's Tracked

### Page Views
- Home page / Product listing
- Product detail pages (PDP)
- Cart page
- Checkout page
- Order confirmation
- Login / Register pages
- Admin dashboard

### E-commerce Events
- `view_item_list` - Product listing viewed
- `view_item` - Product detail viewed
- `add_to_cart` - Product added to cart
- `view_cart` - Cart page viewed
- `begin_checkout` - Checkout initiated
- `purchase` - Order completed
- `search` - Product search performed

### User Information (Privacy-Safe)
- User ID (hashed)
- User type (customer/admin)
- Login status

## Data Layer Structure

### Product Information
```javascript
{
  item_id: "ELE-TEC-001",          // Product SKU
  item_name: "Wireless Headphones",
  item_brand: "TechPro",
  item_category: "Electronics",
  price: 79.99,
  quantity: 1,
  index: 0,
  discount: 20.00
}
```

### Purchase Event Example
```javascript
{
  event: "purchase",
  page_type: "order_confirmation",
  ecommerce: {
    transaction_id: "65abc123...",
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
  },
  user: {
    user_id: "65abc...",
    user_type: "customer",
    logged_in: true
  }
}
```

## Google Tag Manager Setup

### Step 1: Create GTM Account

1. Go to [Google Tag Manager](https://tagmanager.google.com)
2. Click **Create Account**
3. Fill in:
   - Account Name: Your Company Name
   - Country: Your Country
   - Container Name: yourdomain.com
   - Target Platform: **Web**
4. Accept Terms of Service
5. Click **Create**

### Step 2: Get GTM Container ID

After creating, you'll see a container ID like: `GTM-XXXXXXX`

### Step 3: Install GTM Code

**Option A: Automated (Recommended)**

Edit `/views/partials/datalayer.ejs`:

```ejs
<!-- Uncomment and replace GTM-XXXXXXX with your ID -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
```

Edit `/views/partials/datalayer-noscript.ejs`:

```ejs
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```

**Option B: Environment Variable**

Add to `.env`:
```
GTM_ID=GTM-XXXXXXX
```

### Step 4: Configure GTM Tags

#### 4.1 Enable Built-in Variables

In GTM:
1. Go to **Variables**
2. Click **Configure** under Built-In Variables
3. Enable:
   - Page URL
   - Page Hostname
   - Page Path
   - Referrer
   - Click Classes
   - Click Element
   - Click URL

#### 4.2 Create Data Layer Variables

Create variables for:

**Transaction ID:**
- Variable Type: Data Layer Variable
- Data Layer Variable Name: `ecommerce.transaction_id`
- Variable Name: `DLV - Transaction ID`

**Transaction Value:**
- Variable Type: Data Layer Variable
- Data Layer Variable Name: `ecommerce.value`
- Variable Name: `DLV - Transaction Value`

**User ID:**
- Variable Type: Data Layer Variable
- Data Layer Variable Name: `user.user_id`
- Variable Name: `DLV - User ID`

#### 4.3 Create Triggers

**All Pages:**
- Trigger Type: Page View
- This trigger fires on: All Page Views
- Trigger Name: `All Pages`

**Purchase:**
- Trigger Type: Custom Event
- Event name: `purchase`
- This trigger fires on: All Custom Events
- Trigger Name: `Purchase Event`

**Add to Cart:**
- Trigger Type: Custom Event
- Event name: `add_to_cart`
- Trigger Name: `Add to Cart Event`

**Begin Checkout:**
- Trigger Type: Custom Event
- Event name: `begin_checkout`
- Trigger Name: `Begin Checkout Event`

**View Item:**
- Trigger Type: Custom Event
- Event name: `view_item`
- Trigger Name: `View Item Event`

## Google Analytics 4 Setup

### Step 1: Create GA4 Property

1. Go to [Google Analytics](https://analytics.google.com)
2. Create a new GA4 property
3. Get your **Measurement ID** (format: `G-XXXXXXXXXX`)

### Step 2: Add GA4 Tag in GTM

1. In GTM, go to **Tags** → **New**
2. Tag Configuration: **Google Analytics: GA4 Configuration**
3. Measurement ID: `G-XXXXXXXXXX`
4. Triggering: **All Pages**
5. Tag Name: `GA4 - Configuration`
6. Save

### Step 3: Add E-commerce Events

#### Purchase Event Tag

1. **Tags** → **New**
2. Tag Configuration: **Google Analytics: GA4 Event**
3. Configuration Tag: Select your GA4 Configuration tag
4. Event Name: `purchase`
5. Event Parameters:
   - Parameter Name: `transaction_id`
   - Value: `{{DLV - Transaction ID}}`
   
   - Parameter Name: `value`
   - Value: `{{DLV - Transaction Value}}`
   
   - Parameter Name: `currency`
   - Value: `USD`
6. Send E-commerce Data: **Enable**
7. Triggering: **Purchase Event**
8. Tag Name: `GA4 - Purchase Event`
9. Save

#### View Item Event Tag

1. **Tags** → **New**
2. Tag Configuration: **Google Analytics: GA4 Event**
3. Configuration Tag: Select your GA4 Configuration tag
4. Event Name: `view_item`
5. Send E-commerce Data: **Enable**
6. Triggering: **View Item Event**
7. Tag Name: `GA4 - View Item`
8. Save

Repeat for:
- `view_item_list`
- `add_to_cart`
- `view_cart`
- `begin_checkout`

### Step 4: Enable Enhanced Measurement

In GA4 Property:
1. Go to **Data Streams**
2. Select your web stream
3. Click **Enhanced measurement**
4. Enable:
   - Page views
   - Scrolls
   - Outbound clicks
   - Site search
   - Form interactions

## Testing & Debugging

### Option 1: GTM Preview Mode

1. In GTM, click **Preview**
2. Enter your website URL: `http://localhost:3000`
3. Click **Connect**
4. Browse your site
5. Check events firing in GTM Debug panel

### Option 2: Browser Console

Open browser console and type:
```javascript
dataLayer
```

You should see an array of events.

### Option 3: GA4 DebugView

1. In GA4, go to **Configure** → **DebugView**
2. Browse your site
3. Events should appear in real-time

### Option 4: Chrome Extension

Install [Google Tag Assistant](https://chrome.google.com/webstore/detail/tag-assistant-legacy-by-g/kejbdjndbnbjgmefkgdddjlbokphdefk)

## Data Layer Events Reference

### Homepage / Product List
```javascript
{
  event: "view_item_list",
  page_type: "product_list",
  ecommerce: {
    item_list_name: "All Products",
    items: [
      {
        item_id: "ELE-TEC-001",
        item_name: "Wireless Headphones",
        item_brand: "TechPro",
        item_category: "Electronics",
        price: 79.99,
        quantity: 1,
        index: 0
      }
      // ... more items
    ]
  }
}
```

### Product Detail Page (PDP)
```javascript
{
  event: "view_item",
  page_type: "product_detail",
  ecommerce: {
    currency: "USD",
    value: 79.99,
    items: [
      {
        item_id: "ELE-TEC-001",
        item_name: "Wireless Headphones",
        item_brand: "TechPro",
        item_category: "Electronics",
        price: 79.99,
        quantity: 1,
        discount: 20.00
      }
    ]
  }
}
```

### Cart Page
```javascript
{
  event: "view_cart",
  page_type: "cart",
  ecommerce: {
    currency: "USD",
    value: 159.98,
    items: [
      // Cart items array
    ]
  }
}
```

### Checkout Page
```javascript
{
  event: "begin_checkout",
  page_type: "checkout",
  ecommerce: {
    currency: "USD",
    value: 159.98,
    items: [
      // Cart items array
    ]
  }
}
```

### Order Confirmation
```javascript
{
  event: "purchase",
  page_type: "order_confirmation",
  ecommerce: {
    transaction_id: "65abc123...",
    currency: "USD",
    value: 159.98,
    shipping: 0,
    tax: 0,
    items: [
      // Purchased items
    ],
    payment_method: "cash_on_delivery"
  }
}
```

### Search
```javascript
{
  event: "search",
  page_type: "search_results",
  search_term: "headphones",
  search_results: 5
}
```

## Custom Tracking

### Add Custom Events

Edit `/helpers/dataLayer.js` and add:

```javascript
exports.getCustomEvent = (eventName, params, user = null) => {
  return {
    event: eventName,
    ...params,
    user: exports.formatUser(user)
  };
};
```

Use in routes:
```javascript
const dataLayerData = dataLayer.getCustomEvent('button_click', {
  button_name: 'Subscribe',
  button_location: 'footer'
}, req.user);
```

## Facebook Pixel Setup

### Step 1: Create Pixel

1. Go to [Facebook Events Manager](https://business.facebook.com/events_manager)
2. Create a new pixel
3. Get your Pixel ID

### Step 2: Add Pixel to GTM

1. In GTM: **Tags** → **New**
2. Tag Configuration: **Custom HTML**
3. Add Facebook Pixel base code
4. Triggering: **All Pages**
5. Save

### Step 3: Add Conversion Events

Create tags for:
- ViewContent (product pages)
- AddToCart
- InitiateCheckout
- Purchase

Map to your data layer events.

## Privacy & GDPR Compliance

### Cookie Consent

Before tracking, ensure:
1. Display cookie consent banner
2. Don't track until consent given
3. Respect opt-out requests

### Implementation Example

```javascript
// Only push to dataLayer after consent
if (userConsent) {
  dataLayer.push(eventData);
}
```

### PII Protection

The data layer already:
- ✅ Uses hashed user IDs
- ✅ Doesn't include email addresses
- ✅ Doesn't include names
- ✅ Doesn't include addresses

## Troubleshooting

### Data Layer Not Found

**Check:**
```javascript
console.log(window.dataLayer);
```

Should show an array.

**Fix:** Ensure `<%- include('partials/datalayer') %>` is in `<head>`

### Events Not Firing

**Check:**
1. GTM container ID correct
2. Preview mode enabled
3. Browser console for errors
4. Data layer variable names correct

### Purchase Not Tracking

**Check:**
1. Order confirmation page loads
2. Transaction ID exists
3. Items array populated
4. Value is number, not string

## Performance Optimization

### Async Loading

GTM script loads asynchronously by default.

### Minimize Data

Only track necessary fields:
```javascript
// Good
item_id, item_name, price, quantity

// Avoid
item_description, item_image_url, etc.
```

### Batch Events

Group related events when possible.

## Reporting & Analysis

### Key Metrics to Track

**E-commerce:**
- Total revenue
- Transactions
- Average order value
- Products sold
- Conversion rate

**Product Performance:**
- Product views
- Add to cart rate
- Purchase rate
- Revenue by product

**User Behavior:**
- Cart abandonment rate
- Checkout abandonment
- Time to purchase
- Products per transaction

### GA4 Reports

Access in GA4:
- **Monetization** → E-commerce purchases
- **Engagement** → Events
- **User** → Demographics

## Support & Resources

### Documentation
- [Google Tag Manager](https://support.google.com/tagmanager)
- [Google Analytics 4](https://support.google.com/analytics)
- [GA4 E-commerce](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce)

### Tools
- [GTM Preview Mode](https://support.google.com/tagmanager/answer/6107056)
- [GA4 DebugView](https://support.google.com/analytics/answer/7201382)
- [Tag Assistant](https://support.google.com/tagmanager/answer/6107056)

---

## Quick Start Checklist

- [ ] Create GTM account
- [ ] Get GTM container ID
- [ ] Uncomment GTM code in partials
- [ ] Replace `GTM-XXXXXXX` with your ID
- [ ] Test in GTM Preview mode
- [ ] Create GA4 property
- [ ] Add GA4 configuration tag in GTM
- [ ] Add e-commerce event tags
- [ ] Test events in GA4 DebugView
- [ ] Publish GTM container
- [ ] Monitor in GA4 real-time

**Your data layer is ready! Just add your GTM ID and start tracking.** 📊
