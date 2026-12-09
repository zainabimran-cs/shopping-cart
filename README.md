# Shopping Cart

A full-stack e-commerce application built with Next.js where users can browse products, add items to their shopping cart, and place orders.

### User Features

- Browse available products.
- Add products to the shopping cart.
- Update product quantities and manage cart items.
- View product prices and stock availability.
- Securely sign in using GitHub OAuth authentication.
- Place orders through the checkout process.
- View personal order history and track order statuses.
- Cancel pending orders.

### Admin Features

- Secure admin access based on authorized email addresses.
- Add new products with product details, prices, and stock quantities.
- Manage product stock.
- View and manage customer orders.
- Update order statuses through the order workflow (Pending, Paid, Shipped, and Delivered).
- Cancel eligible orders.

### Key Features

- MongoDB database for storing products and orders.
- Server-side price validation to prevent price manipulation.
- Stock validation during checkout.
- MongoDB transactions for reliable order creation and stock management.
- Automatic stock restoration when an order is cancelled.
- Conditional database updates to prevent duplicate stock changes during concurrent requests.
- Protected API routes with authentication and role-based authorization.

**Live Demo:** https://shopping-cart-ruby-eta.vercel.app/

## Tech Stack

### Frontend

- **Next.js 16.5.0** – React framework used to build the application, pages, layouts, and backend API routes using the App Router.
- **React** – Used to create reusable UI components and build interactive user interfaces.
- **JavaScript** – Used for application logic, event handling, API communication, and frontend functionality.
- **Tailwind CSS** – Used for styling components and creating a responsive user interface for different screen sizes.

### State Management & Data Fetching

- **Redux Toolkit** – Used for client-side state management, specifically managing the shopping cart state across different components.

- **TanStack Query (React Query)** – Used for managing server state and handling API requests, including fetching, caching, synchronizing, and updating server data such as products and orders. It also handles loading and error states, automatically refetches data when needed, manages mutations for creating and updating data, and keeps the UI synchronized with the latest server data through query invalidation and cache updates. It manages products and orders data received from the server.

### Backend & Database

- **Next.js API Routes** – Used to build backend endpoints for product management, order creation, order retrieval, and order status updates.
- **MongoDB** – NoSQL database used to store product information, stock quantities, customer orders, and order details.
- **MongoDB Node.js Driver** – Used to connect to MongoDB, perform database operations, and manage transactions for order and stock operations.

### Authentication & Validation

- **NextAuth.js** – Used for user authentication through GitHub OAuth and managing user sessions.
- **Zod** – Used to validate data received from API requests before processing it. It checks required fields, data types, and values, such as product details, prices, stock quantities, and order statuses. It helps prevent invalid or incorrect data from being saved in the database.

### Development Tools

- **Node.js** – JavaScript runtime used to run the Next.js application and its development server.
- **npm** – Used to install dependencies and run project scripts.
- **Git & GitHub** – Used for version control, managing branches, pushing code, and collaborating through pull requests.
- **Prettier** – Used to maintain consistent code formatting.

## Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

Make sure you have the following installed:

- **Node.js** – JavaScript runtime.
- **npm** – Package manager (comes with Node.js).
- **Git** – For cloning the repository.
- **MongoDB** – A MongoDB database or MongoDB Atlas account.
- **GitHub Account** – Required to create a GitHub OAuth App.

### 1. Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/zainabimran-cs/shopping-cart.git
```

### 2. Navigate to the Project Folder

```bash
cd shopping-cart
```

### 3. Install Dependencies

Install all required project dependencies:

```bash
npm install
```

### 4. Create Environment Variables

Create a `.env.local` file in the root directory of the project.

Add the following environment variables:

```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
ADMIN_EMAILS=your_admin_email
```

Replace the placeholder values with your actual credentials.

An `.env.example` file is included in the project as a template. Create your own `.env.local` file using the same variable names and add your actual credentials.

### 5. Configure MongoDB

- Create a MongoDB database or use an existing MongoDB Atlas database.
- Get your MongoDB connection string.
- Add the connection string to `MONGODB_URI` in your `.env.local` file.
- Make sure your database connection is configured correctly.

### 6. Create GitHub OAuth Apps

GitHub OAuth is used for user authentication. Two separate GitHub OAuth Apps are required: one for local development and one for production.

To create an OAuth App:

1. Open GitHub Settings.
2. Go to Developer Settings.
3. Open OAuth Apps.
4. Click **New OAuth App**.
5. Enter the following details.

**1. Localhost OAuth App**

| Setting | Value |
|---|---|
| Application Name | Shopping Cart Localhost |
| Homepage URL | http://localhost:3000 |
| Authorization Callback URL | http://localhost:3000/api/auth/callback/github |

**2. Production OAuth App**

| Setting | Value |
|---|---|
| Application Name | Shopping Cart Production |
| Homepage URL | https://shopping-cart-ruby-eta.vercel.app |
| Authorization Callback URL | https://shopping-cart-ruby-eta.vercel.app/api/auth/callback/github |

Use the localhost OAuth App credentials in your local `.env.local` file and the production OAuth App credentials in Vercel environment variables.

Two separate GitHub OAuth Apps are used for authentication:

**1. Localhost OAuth App**

| Setting | Value |
|---|---|
| Application Name | Shopping Cart Localhost |
| Homepage URL | http://localhost:3000 |
| Authorization Callback URL | http://localhost:3000/api/auth/callback/github |

**2. Production OAuth App**

| Setting | Value |
|---|---|
| Application Name | Shopping Cart Production |
| Homepage URL | https://shopping-cart-ruby-eta.vercel.app |
| Authorization Callback URL | https://shopping-cart-ruby-eta.vercel.app/api/auth/callback/github |

Use the localhost OAuth App credentials in your local `.env.local` file and the production OAuth App credentials in Vercel environment variables.

### 7. Configure Admin Access

Add the email address of the admin GitHub account to the `ADMIN_EMAILS` variable.

For multiple admins, separate email addresses with commas.

### 8. Generate NextAuth Secret

Generate a secure secret for NextAuth using:

```bash
openssl rand -base64 32
```

Add the generated value to `NEXTAUTH_SECRET` in `.env.local`.

### 9. Run the Development Server

Start the application:

```bash
npm run dev
```

Open your browser and visit:

http://localhost:3000

The application should now be running locally.

### 10. Build for Production (Optional)

To check the production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## API Documentation

### Products API

#### GET /api/products

Fetches all products from the database.

- **Access:** Public
- **200:** Products fetched successfully.
- **500:** Failed to fetch products.

#### POST /api/products

Adds a new product to the database after authentication, admin authorization, and Zod validation.

- **Access:** Admin only

**Status Codes:**

- **201:** Product added successfully.
- **400:** Invalid JSON request body or product validation failed.
- **401:** User is not logged in.
- **403:** User does not have admin access.
- **500:** Failed to add product due to a server or database error.

### Orders API

#### GET /api/orders

Fetches all orders belonging to the logged-in user. Orders are sorted by creation date, with the newest orders appearing first.

- **Access:** Authenticated users only.
- **200:** Orders fetched successfully.
- **401:** User is not logged in.
- **500:** Failed to fetch orders.

#### POST /api/orders

Creates a new order after validating the request and checking product availability and stock.

The server fetches actual product details and prices from the database instead of trusting prices sent by the client. Product stock is checked and reduced, and the new order is saved within a MongoDB transaction to ensure both operations succeed together.

- **Access:** Authenticated users only.

**Status Codes:**

- **201:** Order placed successfully.
- **400:** Invalid JSON request body, order validation failed, or invalid product ID.
- **401:** User is not logged in.
- **409:** Product is no longer available or insufficient stock.
- **500:** Failed to place order due to a server or database error.

### Update Order Status and Cancel Orders API

#### PATCH /api/orders/[id]

Updates an order's status or cancels an order using its ID.

- **Access:** Logged-in users and admins.
- **Normal users:** Can cancel only their own pending orders.
- **Admins:** Can update order statuses according to the allowed status transitions.

**Allowed Status Transitions:**

- Pending → Paid
- Pending → Cancelled
- Paid → Shipped
- Paid → Cancelled
- Shipped → Delivered

Orders that are already delivered or cancelled cannot be updated further.

When an order is cancelled, its product stock is automatically restored. The order status update and stock restoration happen within a MongoDB transaction to ensure both operations succeed together.

The API also uses conditional database updates to prevent the same order from being updated or cancelled more than once during concurrent requests.

**Status Codes:**

- **200:** Order status updated or order cancelled successfully.
- **400:** Invalid request body, validation failed, invalid status transition, or order status has already changed.
- **401:** User is not logged in.
- **403:** User does not have permission to update or cancel the order.
- **404:** Order ID is invalid or the order does not exist.
- **500:** Failed to update the order due to a server or database error.

### Admin Orders API

#### GET /api/admin/orders

Fetches all customer orders for admins. Orders are sorted by creation date, with the newest orders appearing first.

**Query Parameters:**

- `page` – Specifies which page of orders to fetch. Each page contains 10 orders. The default page is 1. Admins can navigate between pages using the Previous and Next buttons.
- `status` – Filters orders by status. Admins can select a status from the dropdown to view specific orders. Supported values are `pending`, `paid`, `shipped`, `delivered`, and `cancelled`. By default, all statuses are displayed.

  **Access:** Admin only.

**Pagination:**

- Returns 10 orders per page.
- Provides the total number of orders.
- Provides the current page and total number of pages.

**Example Requests:**

- `/api/admin/orders`
- `/api/admin/orders?page=2`
- `/api/admin/orders?status=pending`
- `/api/admin/orders?page=2&status=shipped`

**Status Codes:**

- **200:** Orders fetched successfully.
- **400:** Invalid page number or order status.
- **401:** User is not logged in.
- **403:** User does not have admin access.
- **500:** Failed to fetch orders due to a server or database error.

### Authentication API

#### GET and POST /api/auth/[...nextauth]

Handles authentication requests using NextAuth.js and GitHub OAuth.

- **Access:** Public authentication endpoint.
- **GET:** Handles authentication-related requests, such as retrieving session information.
- **POST:** Handles authentication actions, such as signing in through GitHub.
- **Authentication Provider:** GitHub OAuth.

## Main Decisions

- **Prices come from the server.** An order request contains only product IDs and quantities, and extra fields such as `price` are rejected. The server reads current prices from MongoDB and calculates the total.

- **The cart stores only `productId` and `quantity`.** It is saved in `localStorage`. Names, prices, and stock are looked up from the fetched product list, so the cart does not keep its own copy of them.

- **Transactions keep orders and stock consistent.** Creating an order reduces stock and saves the order together. Cancelling updates the status and restores stock together. If any step fails, nothing is committed.

- **Conditional updates handle races.** Stock is reduced only if `stock >= quantity`, and a status changes only if it still matches the value that was read. This prevents overselling and restoring stock twice.
