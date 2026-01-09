# E-Commerce UI Documentation

## Overview

This is a simple, modern web UI for the e-commerce backend. It features Google authentication, product browsing, shopping cart, and order management.

## Features

- ✨ **Modern Design**: Glassmorphism effects with gradient backgrounds
- 🔐 **Google Sign-In**: OAuth integration for secure authentication
- 🛍️ **Product Catalog**: Browse available products with images and details
- 🛒 **Shopping Cart**: Add/remove items, adjust quantities
- 📦 **Order Management**: Place orders and view order history
- 📱 **Responsive**: Works on desktop and mobile devices

## Getting Started

### Prerequisites

1. **Backend Server Running**: Make sure the Node.js backend is running on `http://localhost:3000`
   ```bash
   cd d:\node-js-project\schbang-assesment
   npm start
   ```

2. **MongoDB Running**: Ensure MongoDB is running and accessible

### Opening the UI

Since the backend doesn't serve static files by default, you have two options:

#### Option 1: Open Directly in Browser (Recommended for Testing)
Simply open the HTML files in your browser:
- **Login Page**: `d:\node-js-project\schbang-assesment\public\index.html`
- **Shop Page**: `d:\node-js-project\schbang-assesment\public\shop.html`
- **Orders Page**: `d:\node-js-project\schbang-assesment\public\orders.html`

#### Option 2: Use a Simple HTTP Server
```bash
cd d:\node-js-project\schbang-assesment\public
npx http-server -p 8080
```
Then open `http://localhost:8080` in your browser.

## Usage Guide

### 1. Login

**For Development/Testing (No Google Setup Required):**
- Click **"Login as Admin (Dev)"** or **"Login as User (Dev)"**
- These use the mock login endpoints and don't require Google OAuth

**For Production (Requires Google OAuth Setup):**
- Click the Google Sign-In button
- You'll need to configure a valid `GOOGLE_CLIENT_ID` (see Configuration section below)

### 2. Browse Products

After logging in, you'll see the shop page with:
- Product cards showing images, names, descriptions, prices, and stock
- "Add to Cart" buttons for available products

### 3. Shopping Cart

- Click "Add" to add products to your cart
- Cart appears at the bottom when you have items
- Adjust quantities using + and - buttons
- Remove items with the trash icon
- See real-time total calculation

### 4. Place Order

- Click **"Place Order"** button in the cart
- Order will be submitted to the backend
- You'll be redirected to the orders page after successful placement

### 5. View Orders

- Click **"My Orders"** to see your order history
- View order reference IDs, dates, items, and totals
- Pagination available for multiple orders

## Configuration

### Google OAuth Setup (Optional)

To use real Google Sign-In instead of mock login:

1. **Get Google Client ID**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized JavaScript origins: `http://localhost:8080` or `file://`

2. **Update the HTML**:
   - Open `public/index.html`
   - Replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID:
     ```html
     data-client_id="YOUR_ACTUAL_CLIENT_ID_HERE"
     ```

3. **Update Backend**:
   - Update `.env` file with your Google Client ID:
     ```env
     GOOGLE_CLIENT_ID=your_actual_client_id
     ```

### API Configuration

If your backend runs on a different port or host, update the `API_BASE_URL` in:
- `public/auth.js`
- `public/shop.js`
- `public/orders.js`

```javascript
const API_BASE_URL = 'http://localhost:3000/v1';
```

## File Structure

```
public/
├── index.html      # Login page
├── shop.html       # Product listing and cart
├── orders.html     # Order history
├── styles.css      # All styling
├── auth.js         # Authentication logic
├── shop.js         # Shop and cart logic
├── orders.js       # Orders display logic
└── README_UI.md    # This file
```

## API Endpoints Used

- `POST /v1/auth/google` - Google OAuth login
- `POST /v1/auth/login/default` - Mock admin login
- `POST /v1/auth/login/default-user` - Mock user login
- `GET /v1/products` - Get product list
- `POST /v1/orders` - Place an order
- `GET /v1/orders` - Get order history

## Features Breakdown

### Authentication
- Google Sign-In integration
- Mock login for development
- JWT token storage in localStorage
- Auto-redirect based on auth state

### Product Management
- Fetch products from API
- Display with images, prices, stock
- Handle out-of-stock items
- Responsive grid layout

### Shopping Cart
- Add/remove items
- Quantity management
- Stock validation
- Real-time total calculation
- Persistent during session

### Order Management
- Place orders with multiple items
- View order history
- Pagination support
- Order reference IDs
- Date formatting

## Design Features

- **Glassmorphism**: Frosted glass effect on cards
- **Gradient Background**: Vibrant purple-pink gradient
- **Smooth Animations**: Hover effects and transitions
- **Modern Typography**: Inter font from Google Fonts
- **Responsive Design**: Mobile-friendly layout
- **Alert System**: Success/error notifications
- **Loading States**: Spinners for async operations

## Troubleshooting

### CORS Issues
If you see CORS errors, make sure:
- Backend is running on `http://localhost:3000`
- You're accessing the UI from the same origin or using a proper HTTP server

### Products Not Loading
- Check if backend is running
- Verify MongoDB has products (you may need to create some via Swagger UI)
- Check browser console for errors
- Verify authentication token is valid

### Google Sign-In Not Working
- Ensure you have a valid Google Client ID
- Check that the Client ID is correctly set in `index.html`
- Verify authorized JavaScript origins in Google Cloud Console
- Use mock login for testing instead

### Orders Not Appearing
- Make sure you've placed at least one order
- Check authentication token
- Verify backend `/v1/orders` endpoint is working

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Security Notes

- JWT tokens stored in localStorage (consider httpOnly cookies for production)
- Always use HTTPS in production
- Validate all user inputs on backend
- Keep Google Client ID secure
- Don't commit sensitive credentials to version control

## Next Steps

For production deployment:
1. Set up proper static file serving in the backend
2. Configure real Google OAuth credentials
3. Use environment variables for API URLs
4. Implement HTTPS
5. Add more robust error handling
6. Consider using a frontend framework (React, Vue, etc.) for larger applications
