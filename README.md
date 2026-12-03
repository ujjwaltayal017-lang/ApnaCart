# ApnaCart 🛒

### Full-Stack E-Commerce Platform \| MERN Stack

ApnaCart is a full-stack e-commerce web application built with the MERN
stack. It contains three independently running parts: a customer
shopping frontend, an admin dashboard, and a Node.js/Express REST API
backed by MongoDB.

Customers can browse products, manage a size-based cart, register or
sign in, place orders using Cash on Delivery or Razorpay, and use the
voice-assistant interface. Administrators can sign in to manage product
listings and order status.

------------------------------------------------------------------------

## 📌 Table of Contents

-   [Project Overview](#-project-overview)
-   [Live Demo](#-live-demo)
-   [Features](#-features)
-   [Technology Stack](#-technology-stack)
-   [Application Architecture](#-application-architecture)
-   [Project Structure](#-project-structure)
-   [REST API Documentation](#-rest-api-documentation)
    -   [Base URL](#base-url)
    -   [Authentication](#authentication)
    -   [Authentication Routes](#1-authentication-routes)
    -   [User Routes](#2-user-routes)
    -   [Product Routes](#3-product-routes)
    -   [Cart Routes](#4-cart-routes)
    -   [Order Routes](#5-order-routes)
    -   [Common HTTP Status Codes](#common-http-status-codes)
-   [Database Models](#-database-models)
-   [Environment Variables](#-environment-variables)
-   [Installation and Local Setup](#-installation-and-local-setup)
-   [Run with Docker](#-run-with-docker)
-   [Payment Flow](#-payment-flow)
-   [Authentication and Security](#-authentication-and-security)
-   [Deployment](#-deployment)
-   [Available Scripts](#-available-scripts)
-   [Future Improvements](#-future-improvements)
-   [Author](#-author)

------------------------------------------------------------------------

## 🎯 Project Overview

ApnaCart is designed as a practical e-commerce system with a clear
separation of concerns:

  -----------------------------------------------------------------------
  Application                         Responsibility
  ----------------------------------- -----------------------------------
  Customer Frontend                   Product discovery, cart,
                                      authentication, checkout and order
                                      history

  Admin Dashboard                     Admin login, product management and
                                      order management

  Backend API                         Authentication, business logic,
                                      database operations, image upload
                                      and payment processing

  MongoDB                             Stores users, products and orders
  -----------------------------------------------------------------------

The frontend applications communicate with the backend through RESTful
HTTP endpoints. The backend uses Mongoose to interact with MongoDB.

## 🌐 Live Demo

Add or update the deployed URLs here when deployment addresses change:

-   **Customer Store:** https://apnacart-frontend.onrender.com
-   **Admin Dashboard:** https://apnacart-admin.onrender.com
-   **Backend API:** Configure the deployed backend URL used by your
    frontend.

The backend root route responds with:

``` text
API is running...
```

## ✨ Features

### 🛍️ Customer Store

-   Browse the available product catalogue.
-   View individual product details and product images.
-   Explore products by category and sub-category.
-   Select product sizes.
-   Add products to the shopping cart.
-   Update item quantities or remove items from the cart.
-   Register and log in using email and password.
-   Google sign-in integration through Firebase.
-   View the currently authenticated user.
-   Place orders using Cash on Delivery.
-   Pay online through Razorpay.
-   View personal order history.
-   Voice-assistant interface for supported shopping interactions.

### 🧑‍💼 Admin Dashboard

-   Separate admin login.
-   Protected admin routes.
-   View the admin account information.
-   Add products with multiple images.
-   Upload product images to Cloudinary.
-   View the product list.
-   Remove products.
-   View all customer orders.
-   Update order status.

### ⚙️ Backend and API

-   REST API built with Express.js.
-   MongoDB database integration using Mongoose.
-   JWT-based user and admin authentication.
-   Password hashing with bcrypt.
-   HTTP-only authentication cookies.
-   Support for Bearer token authentication.
-   Role-specific middleware for protected admin operations.
-   Image upload handling with Multer and Cloudinary.
-   Razorpay order creation and payment-signature verification.
-   CORS configuration for customer and admin applications.

### 🐳 Development and Deployment

-   Separate frontend, backend and admin applications.
-   Dockerfiles for the applications.
-   Docker Compose configuration.
-   Environment-based configuration.

------------------------------------------------------------------------

## 🧰 Technology Stack

  Layer                    Technologies
  ------------------------ -----------------------------------------
  Frontend                 React 19, JavaScript, React Router
  Styling                  Tailwind CSS 4, CSS
  Build Tool               Vite
  HTTP Client              Axios
  Backend                  Node.js, Express 5
  Database                 MongoDB, Mongoose
  Authentication           JSON Web Token (JWT), bcryptjs
  Validation               Validator
  Image Upload             Multer, Cloudinary
  Google Authentication    Firebase
  Payment Gateway          Razorpay
  Other Backend Packages   CORS, cookie-parser, dotenv, Nodemailer
  Containerization         Docker, Docker Compose
  Version Control          Git, GitHub
  Deployment               Render (configured deployment)

------------------------------------------------------------------------

## 🏗️ Application Architecture

``` text
                   ┌────────────────────────┐
                   │      Customer          │
                   └───────────┬────────────┘
                               │
                               ▼
                   ┌────────────────────────┐
                   │   React Storefront     │
                   │   Vite / Axios         │
                   └───────────┬────────────┘
                               │ REST API
                               ▼
┌────────────────────┐  ┌────────────────────────┐
│       Admin        │  │    Node.js + Express   │
│   React Dashboard  ├─►│       REST API         │
└────────────────────┘  └───────────┬────────────┘
                                    │
                  ┌─────────────────┼─────────────────┐
                  ▼                 ▼                 ▼
           ┌────────────┐    ┌────────────┐    ┌────────────┐
           │  MongoDB   │    │ Cloudinary │    │  Razorpay  │
           │  Database │    │   Images   │    │  Payments  │
           └────────────┘    └────────────┘    └────────────┘
```

**Request flow:** The React applications send HTTP requests to the
Express API. Authentication middleware protects private endpoints.
Controllers execute the application logic, Mongoose reads or updates
MongoDB documents, and the API returns JSON responses.

------------------------------------------------------------------------

## 📁 Project Structure

``` text
ApnaCart/
│
├── admin/                         # Admin dashboard (React + Vite)
│   ├── src/
│   │   ├── components/            # Navigation and sidebar
│   │   ├── context/               # Admin and authentication state
│   │   ├── pages/                 # Login, Home, Add, Lists, Orders
│   │   └── utils/                 # Authentication utilities
│   ├── Dockerfile
│   └── package.json
│
├── backend/                       # Express REST API
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   └── userController.js
│   │
│   ├── db/
│   │   ├── db.js                  # MongoDB connection
│   │   ├── token.js               # JWT generation
│   │   └── cloudinary.js          # Cloudinary configuration/helper
│   │
│   ├── middleware/
│   │   ├── adminAuth.js           # Admin route protection
│   │   ├── isAuth.js              # User authentication
│   │   └── multer.js              # Image upload handling
│   │
│   ├── models/
│   │   ├── order.model.js
│   │   ├── product.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── .env.example
│   ├── Dockerfile
│   ├── server.js
│   └── package.json
│
├── frontend/                      # Customer storefront (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── assets/
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
└── docker-compose.yml
```

------------------------------------------------------------------------

# 🔌 REST API Documentation

The backend exposes RESTful endpoints grouped by authentication, users,
products, cart and orders.

## Base URL

Local development:

``` text
http://localhost:8000
```

Production:

``` text
https://<your-backend-domain>
```

All request and response examples below use JSON unless an endpoint
specifically requires `multipart/form-data`.

### Authentication

The API supports two ways of sending the JWT:

1.  **HTTP-only cookie:** The server sets a cookie named `token` during
    login or registration. Browser requests that use cookie
    authentication must send credentials.
2.  **Bearer token:** Send the token in the request header:

``` http
Authorization: Bearer <JWT_TOKEN>
```

The user authentication middleware checks the token and attaches the
authenticated user's ID to the request. Admin routes use a separate
middleware that verifies the admin token and configured admin email.

### 1. Authentication Routes

Base path: `/api/auth`

  -----------------------------------------------------------------------
  Method            Endpoint          Access            Description
  ----------------- ----------------- ----------------- -----------------
  POST              `/register`       Public            Register a new
                                                        customer

  POST              `/login`          Public            Log in with email
                                                        and password

  GET               `/logout`         Public            Clear the
                                                        authentication
                                                        cookie

  POST              `/google-login`   Public            Sign in using
                                                        Google/Firebase
                                                        identity details

  POST              `/adminlogin`     Public            Admin login
  -----------------------------------------------------------------------

#### Register

`POST /api/auth/register`

Request body:

``` json
{
  "name": "Ujjwal",
  "email": "ujjwal@example.com",
  "password": "your-password"
}
```

Validation performed: - Name, email and password are required. - Email
format is validated. - Password must contain at least 8 characters. -
Duplicate email registration is rejected. - Password is hashed using
bcrypt before storage.

#### Login

`POST /api/auth/login`

Request body:

``` json
{
  "email": "ujjwal@example.com",
  "password": "your-password"
}
```

#### Google Login

`POST /api/auth/google-login`

Request body:

``` json
{
  "name": "Ujjwal",
  "email": "ujjwal@example.com",
  "idToken": "<FIREBASE_ID_TOKEN>"
}
```

When `FIREBASE_API_KEY` is configured on the backend, the API verifies
the Firebase ID token with Google's Identity Toolkit before accepting
the email. Configure Firebase correctly for production use.

#### Admin Login

`POST /api/auth/adminlogin`

Request body:

``` json
{
  "email": "admin@example.com",
  "password": "your-admin-password"
}
```

Admin credentials are checked against `ADMIN_EMAIL` and `ADMIN_PASSWORD`
on the backend. A successful login sets the admin JWT cookie.

### 2. User Routes

Base path: `/api/user`

  -------------------------------------------------------------------------
  Method            Endpoint            Access            Description
  ----------------- ------------------- ----------------- -----------------
  GET               `/getcurrentuser`   User              Get the
                                                          authenticated
                                                          customer's
                                                          profile

  GET               `/getadmin`         Admin             Verify admin
                                                          authentication
                                                          and get admin
                                                          details
  -------------------------------------------------------------------------

Full endpoints:

``` text
GET /api/user/getcurrentuser
GET /api/user/getadmin
```

The customer profile response excludes the password field. The admin
endpoint returns the configured admin email and role when the admin
token is valid.

### 3. Product Routes

Base path: `/api/product`

  Method   Endpoint        Access   Description
  -------- --------------- -------- -------------------------------
  GET      `/list`         Public   Get all products
  GET      `/:id`          Public   Get one product by MongoDB ID
  POST     `/addproduct`   Admin    Add a product
  DELETE   `/remove/:id`   Admin    Delete a product

#### Get All Products

``` http
GET /api/product/list
```

Returns the product list sorted by creation date, newest first.

#### Get Product by ID

``` http
GET /api/product/:id
```

Example:

``` http
GET /api/product/PRODUCT_ID
```

#### Add Product

``` http
POST /api/product/addproduct
```

Access: Admin only.

Content type: `multipart/form-data`

Form fields:

  Field           Description
  --------------- -------------------------------------
  `name`          Product name
  `description`   Product description
  `price`         Product price
  `category`      Product category
  `subCategory`   Product sub-category
  `sizes`         JSON array or comma-separated sizes
  `bestSeller`    `true` or `false`
  `image1`        Primary product image (required)
  `image2`        Optional second image
  `image3`        Optional third image
  `image4`        Optional fourth image

The backend uses Multer to receive image files and Cloudinary to upload
them. The returned secure image URLs are stored with the product
document.

#### Remove Product

``` http
DELETE /api/product/remove/:id
```

Access: Admin only.

### 4. Cart Routes

Base path: `/api/cart`

All cart routes require customer authentication.

  -----------------------------------------------------------------------
  Method            Endpoint          Access            Description
  ----------------- ----------------- ----------------- -----------------
  GET               `/get`            User              Fetch the
                                                        authenticated
                                                        user's cart

  POST              `/get`            User              Fetch the
                                                        authenticated
                                                        user's cart (POST
                                                        compatibility
                                                        route)

  POST              `/add`            User              Add one unit of a
                                                        product size to
                                                        cart

  POST              `/update`         User              Update quantity
                                                        or remove a
                                                        product size
  -----------------------------------------------------------------------

#### Get Cart

``` http
GET /api/cart/get
```

#### Add to Cart

``` http
POST /api/cart/add
```

Request body:

``` json
{
  "itemId": "PRODUCT_MONGODB_ID",
  "size": "M"
}
```

If the selected product and size already exist in the cart, the quantity
is increased by one.

#### Update Cart Quantity

``` http
POST /api/cart/update
```

Request body:

``` json
{
  "itemId": "PRODUCT_MONGODB_ID",
  "size": "M",
  "quantity": 2
}
```

Set `quantity` to `0` or a negative number to remove that size from the
cart. If no sizes remain for a product, its cart entry is removed.

### 5. Order Routes

Base path: `/api/order`

#### Customer Order Routes

  Method   Endpoint             Access   Description
  -------- -------------------- -------- --------------------------------------
  POST     `/placeorder`        User     Place an order, including COD orders
  POST     `/razorpay`          User     Create a Razorpay order
  POST     `/razorpay/verify`   User     Verify Razorpay payment signature
  GET      `/userorders`        User     Get the authenticated user's orders

#### Place Order (COD)

``` http
POST /api/order/placeorder
```

Request body:

``` json
{
  "items": [
    {
      "itemId": "PRODUCT_MONGODB_ID",
      "size": "M",
      "quantity": 1
    }
  ],
  "amount": 1499,
  "address": "Customer delivery address",
  "paymentMethod": "cod"
}
```

`paymentMethod` defaults to `cod` if it is not provided. On successful
order creation, the backend saves the order and clears the user's cart.

#### Create Razorpay Order

``` http
POST /api/order/razorpay
```

Request body:

``` json
{
  "items": [
    {
      "itemId": "PRODUCT_MONGODB_ID",
      "size": "M",
      "quantity": 1
    }
  ],
  "amount": 1499,
  "address": "Customer delivery address"
}
```

The backend creates an order record, creates a Razorpay order in INR
(amount converted to paise), and saves the Razorpay order ID in MongoDB.

#### Verify Razorpay Payment

``` http
POST /api/order/razorpay/verify
```

Request body:

``` json
{
  "razorpay_order_id": "order_xxxxxxxxx",
  "razorpay_payment_id": "pay_xxxxxxxxx",
  "razorpay_signature": "razorpay_signature"
}
```

The backend generates an HMAC SHA-256 signature using the Razorpay
secret and compares it with the signature received from Razorpay. If it
matches, the order's payment status is updated and the payment ID is
stored.

#### Get Customer Orders

``` http
GET /api/order/userorders
```

Returns orders belonging to the authenticated customer, sorted by date
in descending order.

#### Admin Order Routes

  Method   Endpoint               Access   Description
  -------- ---------------------- -------- --------------------------
  GET      `/allorders`           Admin    Get all customer orders
  PUT      `/updateorderstatus`   Admin    Update an order's status

#### Get All Orders

``` http
GET /api/order/allorders
```

#### Update Order Status

``` http
PUT /api/order/updateorderstatus
```

Request body:

``` json
{
  "orderId": "ORDER_MONGODB_ID",
  "status": "Shipped"
}
```

The status value is stored on the order document.

### Common HTTP Status Codes

  Status   Meaning
  -------- --------------------------------------------------------
  200      Request successful
  201      Resource created successfully
  400      Invalid request, missing fields or invalid credentials
  401      Authentication missing, invalid or expired
  403      Authenticated account does not have admin access
  404      Requested user, product or order not found
  500      Internal server error

> **API note:** These endpoints and request fields are documented from
> the routes and controllers in this repository. For exact response
> properties, refer to the corresponding controller implementation. The
> API currently does not define a single standardized response schema
> for every endpoint.

------------------------------------------------------------------------

## 🗄️ Database Models

ApnaCart uses MongoDB with Mongoose schemas.

### User Model

Collection/model: `User`

  Field         Type     Description
  ------------- -------- -------------------------------------------
  `name`        String   Customer name
  `email`       String   Unique, lowercase email
  `password`    String   Hashed password
  `cartData`    Object   Cart items grouped by product ID and size
  `createdAt`   Date     Created timestamp
  `updatedAt`   Date     Updated timestamp

### Product Model

Collection/model: `product`

  Field                Type      Description
  -------------------- --------- --------------------------------
  `name`               String    Product name
  `image1`             String    Primary image URL
  `image2`--`image4`   String    Optional additional image URLs
  `description`        String    Product description
  `price`              Number    Product price
  `category`           String    Product category
  `subCategory`        String    Product sub-category
  `sizes`              Array     Available sizes
  `date`               Number    Product creation time
  `bestSeller`         Boolean   Best-seller flag
  `createdAt`          Date      Created timestamp
  `updatedAt`          Date      Updated timestamp

### Order Model

Collection/model: `Order`

  Field               Type      Description
  ------------------- --------- --------------------------------------
  `userId`            String    Customer ID
  `items`             Array     Ordered items
  `amount`            Number    Order amount
  `address`           String    Delivery address
  `status`            String    Order status; defaults to `pending`
  `paymentMethod`     String    Payment method
  `payment`           Boolean   Payment completion flag
  `razorpayOrderId`   String    Razorpay order ID, when applicable
  `paymentId`         String    Razorpay payment ID, when applicable
  `date`              Number    Order creation timestamp
  `createdAt`         Date      Created timestamp
  `updatedAt`         Date      Updated timestamp

------------------------------------------------------------------------

## 🔐 Environment Variables

Create environment files locally. Do not commit real credentials to
GitHub.

### Backend --- `backend/.env`

The repository includes `backend/.env.example` as a template.

``` env
PORT=8000

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_jwt_secret

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

FIREBASE_API_KEY=your_firebase_web_api_key

CLIENT_URLS=http://localhost:5173,http://localhost:5174
```

  Variable                  Purpose
  ------------------------- ----------------------------------------------
  `PORT`                    Backend server port; defaults to `8000`
  `MONGO_URI`               MongoDB connection string
  `JWT_SECRET`              Secret used to sign and verify JWTs
  `ADMIN_EMAIL`             Admin login email
  `ADMIN_PASSWORD`          Admin login password
  `CLOUDINARY_NAME`         Cloudinary cloud name
  `CLOUDINARY_API_KEY`      Cloudinary API key
  `CLOUDINARY_API_SECRET`   Cloudinary API secret
  `RAZORPAY_KEY_ID`         Razorpay key ID
  `RAZORPAY_KEY_SECRET`     Razorpay secret key
  `FIREBASE_API_KEY`        Used by backend to verify Firebase ID tokens
  `CLIENT_URLS`             Optional comma-separated extra CORS origins

### Customer Frontend --- `frontend/.env`

The repository includes `frontend/.env.example`.

``` env
VITE_FIREBASE_API_KEY=your_firebase_web_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Vite exposes variables prefixed with `VITE_` to browser code. Never put
private secrets such as Razorpay secret keys, JWT secrets, or database
credentials in frontend environment variables.

### Admin Frontend

The uploaded project does not include an `admin/.env.example`. Check the
admin source configuration before adding environment variables; do not
assume variable names that are not used by its code.

------------------------------------------------------------------------

## 🚀 Installation and Local Setup

### Prerequisites

Install:

-   Node.js (a current LTS version is recommended)
-   npm
-   MongoDB Atlas account or a local MongoDB instance
-   Git
-   Cloudinary account for product image uploads
-   Razorpay account for online payment testing
-   Firebase project for Google sign-in

### 1. Clone the Repository

``` bash
git clone https://github.com/ujjwaltayal017-lang/ApnaCart.git
cd ApnaCart
```

### 2. Configure Environment Files

Create:

``` text
backend/.env
frontend/.env
```

Copy the example files where available and add your own credentials.

### 3. Install Backend Dependencies

``` bash
cd backend
npm install
```

Start the backend:

``` bash
npm run dev
```

The backend runs on:

``` text
http://localhost:8000
```

### 4. Install Customer Frontend Dependencies

Open a new terminal from the project root:

``` bash
cd frontend
npm install
npm run dev
```

Vite normally serves the customer frontend at:

``` text
http://localhost:5173
```

### 5. Install Admin Dashboard Dependencies

Open another terminal from the project root:

``` bash
cd admin
npm install
npm run dev
```

Vite normally serves the admin dashboard at:

``` text
http://localhost:5173
```

**Important:** Both Vite applications use the default Vite port unless
configured otherwise. To run them together, start one on port `5173` and
the other on `5174` (for example, use `npm run dev -- --port 5174` for
the second app). The backend CORS allowlist already includes both local
origins.

------------------------------------------------------------------------

## 🐳 Run with Docker

Docker and Docker Compose must be installed and running.

The root `docker-compose.yml` defines three services:

  Service             Container name         Host port
  ------------------- ---------------------- -----------
  Backend             `ecommerce-backend`    `8000`
  Customer frontend   `ecommerce-frontend`   `5173`
  Admin dashboard     `ecommerce-admin`      `5174`

Create `backend/.env` and `frontend/.env` before starting. The current
Compose file passes the backend and frontend env files; it does not
specify an admin env file.

From the project root:

``` bash
docker compose up --build
```

Run in detached mode:

``` bash
docker compose up --build -d
```

View running containers:

``` bash
docker compose ps
```

Stop containers:

``` bash
docker compose down
```

**Docker configuration note:** The Compose file maps the admin app to
host port `5174`, but the admin Vite server must also listen on
`0.0.0.0` and the intended container port for reliable access from
outside the container. Verify the Dockerfile and Vite command if the
admin page is not reachable.

------------------------------------------------------------------------

## 💳 Payment Flow

### Cash on Delivery (COD)

1.  Customer selects products and proceeds to checkout.
2.  The frontend sends the order details to
    `POST /api/order/placeorder`.
3.  The backend creates an order with `payment: false`.
4.  The backend saves the order in MongoDB.
5.  The customer's cart is cleared after the order is saved.

### Razorpay

1.  Customer chooses online payment.
2.  Frontend calls `POST /api/order/razorpay`.
3.  Backend creates an order in MongoDB.
4.  Backend creates a Razorpay order with amount in paise and currency
    INR.
5.  Razorpay order ID is saved in the MongoDB order.
6.  The frontend completes the Razorpay checkout.
7.  Frontend sends the Razorpay order ID, payment ID and signature to
    `POST /api/order/razorpay/verify`.
8.  Backend verifies the HMAC SHA-256 signature using the Razorpay
    secret.
9.  If verification succeeds, the order is marked as paid and the
    payment ID is saved.

Use Razorpay test credentials while developing. Keep the Razorpay secret
key on the backend only.

------------------------------------------------------------------------

## 🛡️ Authentication and Security

-   Customer passwords are hashed with `bcryptjs` before being saved.
-   User and admin authentication use JWT.
-   The server sets the `token` cookie as HTTP-only, Secure and
    SameSite=None.
-   User-protected endpoints use `isAuth` middleware.
-   Admin-protected endpoints use `adminAuth` middleware.
-   Admin middleware checks the JWT and compares its email with the
    configured admin email.
-   Product image uploads are restricted to image MIME types and a 10 MB
    file-size limit by Multer.
-   CORS allows the configured production origins, local frontend
    origins and optional `CLIENT_URLS`.
-   Secrets should be stored in environment variables, not source code.

For production, use strong credentials, HTTPS, carefully restricted CORS
origins, validated payment amounts and server-side order/item price
verification. Do not trust client-submitted totals without recalculating
them on the server.

------------------------------------------------------------------------

## ☁️ Deployment

The project is structured so the customer frontend, admin dashboard and
backend API can be deployed as separate services.

Deployment checklist:

1.  Deploy the backend and configure its environment variables.
2.  Connect the backend to MongoDB Atlas.
3.  Configure Cloudinary and Razorpay credentials on the backend.
4.  Deploy the customer frontend and set its required `VITE_` variables.
5.  Deploy the admin dashboard.
6.  Add the deployed frontend and admin origins to backend `CLIENT_URLS`
    or the allowed-origin list.
7.  Confirm that frontend and admin API requests use the deployed
    backend URL.
8.  Test registration, login, product loading, cart, COD, Razorpay and
    admin operations after deployment.

The backend currently includes these default allowed origins:

``` text
https://apnacart-frontend.onrender.com
https://apnacart-admin.onrender.com
http://localhost:5173
http://localhost:5174
```

Update them if your deployed domains change.

------------------------------------------------------------------------

## 📜 Available Scripts

### Backend

  Command         Description
  --------------- ------------------------------
  `npm install`   Install backend dependencies
  `npm run dev`   Start backend using nodemon
  `npm start`     Start backend using Node.js

### Frontend and Admin

  Command             Description
  ------------------- -------------------------------
  `npm install`       Install dependencies
  `npm run dev`       Start Vite development server
  `npm run build`     Create production build
  `npm run preview`   Preview production build
  `npm run lint`      Run Oxlint

------------------------------------------------------------------------

## 🔮 Future Improvements

Potential improvements for future versions:

-   Add pagination, filtering and sorting to product APIs.
-   Add product search and advanced filters.
-   Add server-side validation for order items and prices.
-   Add stock and inventory management.
-   Add order cancellation and refund workflows.
-   Add centralized API error handling and consistent response formats.
-   Add automated backend API tests.
-   Add API documentation with Swagger / OpenAPI.
-   Add rate limiting and stronger request validation.
-   Add an order tracking timeline.
-   Improve accessibility and mobile responsiveness.

------------------------------------------------------------------------

## 👨‍💻 Author

**Ujjwal Tayal**

-   GitHub:
    [ujjwaltayal017-lang](https://github.com/ujjwaltayal017-lang)
-   LinkedIn: [Ujjwal
    Tayal](https://www.linkedin.com/in/ujjwal-tayal-79380732b/)
-   Portfolio:
    [ujjwal-tayal-portfolio.onrender.com](https://ujjwal-tayal-portfolio.onrender.com)

## ⭐ Support

If you find this project useful, consider giving the repository a star.

**Repository:**
[github.com/ujjwaltayal017-lang/ApnaCart](https://github.com/ujjwaltayal017-lang/ApnaCart)
