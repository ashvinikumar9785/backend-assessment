# E-commerce Backend (Advanced)

A robust, production-grade backend for an e-commerce store built with Node.js, Express, and MongoDB.

## Features

-   **Authentication**: Google Login Only (ID Token verification) and specific mocked routes for development.
-   **Products**: Multi-image support (AWS S3), sequence management.
-   **Orders**: Unique readable reference IDs (e.g., `ORD-871231-A9`), stock management.
-   **Notifications**: Real email delivery via SMTP (Nodemailer).
-   **Documentation**: Swagger/OpenAPI available at `/v1/docs`.
-   **Architecture**: Layered MVC (Routes, Controllers, Services, Models).

## Prerequisites

-   Node.js v14+
-   MongoDB (Running locally or hosted)

## Installation & Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Variables**
    Create a `.env` file in the root directory. You can copy the example below:

    ```env
    PORT=3000
    MONGODB_URI=mongodb://127.0.0.1:27017/schbang_ecommerce
    JWT_SECRET=super_secret_key
    JWT_EXPIRES_IN=1d

    # Google Auth (Mock keys work in development)
    GOOGLE_CLIENT_ID=your_google_client_id

    # AWS S3 (Dummy keys work for mock upload)
    AWS_ACCESS_KEY_ID=your_access_key
    AWS_SECRET_ACCESS_KEY=your_secret_key
    AWS_REGION=us-east-1
    AWS_BUCKET_NAME=your_bucket_name

    # Email (Ethereal credentials generated automatically if not provided)
    SMTP_HOST=smtp.ethereal.email
    SMTP_PORT=587
    SMTP_USERNAME=your_ethereal_user
    SMTP_PASSWORD=your_ethereal_pass
    EMAIL_FROM=noreply@ecommerce.com
    ```

## Running the Application

### 1. Start MongoDB
Ensure your MongoDB service is running locally (`mongod`) or update `MONGODB_URI` to point to your cloud instance.

### 2. Start the Server
```bash
npm start
# OR
node index.js
```
The server will start on **http://localhost:3000**.

## API Documentation (Swagger)

Once the server is running, you can access the interactive API documentation at:
**[http://localhost:3000/v1/docs](http://localhost:3000/v1/docs)**

## API Base Path
All API endpoints are prefixed with `/v1`.
Example: `http://localhost:3000/v1/products`

## Login & Seeding

On the first run, the system automatically seeds a default **Admin** and **Regular User**.

### Helper Testing Routes
For development convenience, use these endpoints to get an access token without a real Google ID token:


-   **Admin Login**: `POST /v1/auth/login/default`
-   **User Login**: `POST /v1/auth/login/default-user`

## Web UI

A modern, responsive web interface is available in the `public/` directory.

### Features

-   🎨 **Modern Design**: Glassmorphism UI with gradient backgrounds
-   🔐 **Google Sign-In**: OAuth integration + mock login for development
-   🛍️ **Shopping**: Browse products, add to cart, place orders
-   📦 **Order History**: View past orders with pagination
-   📱 **Responsive**: Works on desktop and mobile

### Accessing the UI

**Option 1 (Simplest):**
Open in your browser:
```
file:///d:/node-js-project/schbang-assesment/public/index.html
```

**Option 2:**
Navigate to `d:\node-js-project\schbang-assesment\public\` and double-click `index.html`

### Quick Start

1.  **Start the backend** (if not already running):
    ```bash
    npm start
    ```

2.  **Open the UI** in your browser (see above)

3.  **Login**: Click **"Login as Admin (Dev)"** or **"Login as User (Dev)"** for testing

4.  **Shop**: Browse products, add to cart, and place orders!

### UI Pages

-   **Login** (`index.html`) - Authentication with Google Sign-In
-   **Shop** (`shop.html`) - Product listing and shopping cart
-   **Orders** (`orders.html`) - Order history with pagination

### Documentation

For detailed UI documentation, setup instructions, and troubleshooting, see:
-   `public/README_UI.md` - Complete UI documentation

### Notes

-   The UI uses **mock login endpoints** for easy testing without Google OAuth setup
-   All API calls include **console logging** for debugging (press F12 in browser)
-   **Products must exist** in the database - create them via Swagger UI at `/v1/docs`

