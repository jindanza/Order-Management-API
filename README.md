# Order Management API

An order management API, built with **Express.js**, **PostgreSQL**, and **Sequelize**.

---

## ✨ Features

- **Authentication & Authorization**
  - User login/registration with **JWT**.
  - Role-based authorization (**admin** / **customer**).

- **Product Management**
  - CRUD (Create, Read, Update, Delete) products by **admin**.

- **Order Management**
  - Create product orders with stock automatically reduced within a database transaction.
  - View order history and order details for the currently logged-in user.
  - Update order status (e.g., `paid`, `shipped`, `cancelled`) by **admin**.

- **Validation & Error Handling**
  - Uses **express-validator**.
  - Centralized error handling.

- **Schema Synchronization**
 Automatically creates or modifies database tables when the application starts via `sequelize.sync({ alter: true })`.

---

## 🛠️ Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Web framework for Node.js.
- **Sequelize** – ORM (Object-Relational Mapping).
- **PostgreSQL** – Relational database management system.
- **bcryptjs**, **jsonwebtoken**, **express-validator**, **helmet**, **dotenv**.

---

## 🚀 Getting Started

### 1. Prerequisites

- **Node.js** v14 or higher.
- **npm** or **yarn**.
- **PostgreSQL** database installed and running.

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example `.env` file and fill in the required variables.

```bash
cp .env.example .env
# Fill in DB_*, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
```
Make sure you have **created a database**, then fill in the database connection details in the .env file.

The API will automatically create the first admin user if none exists, using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` defined in the `.env` file.

### 4. Run the API

```bash
npm run dev
# or
npm start
```

The server will run at **http://localhost:3000** by default.  
Database tables will be automatically created when the server starts.

---

## 📮 Postman Collection

Use the provided collection:  
`postman/Order_Management_API.postman_collection.json`

### How to Use

1. Open **Postman**.
2. Create a new **Environment** named `Development`.
3. Add a variable:
   - `base_url` → `http://localhost:3000`
4. Select the `Development` environment from the dropdown in the top right.
5. Import the provided Postman collection.

---

## 📌 API Endpoints

| Folder   | Method | Endpoint                      | Description                            | Access         |
|----------|--------|--------------------------------|----------------------------------------|----------------|
| Auth     | POST   | `/api/auth/register`           | Register a new user                    | Public         |
| Auth     | POST   | `/api/auth/login`              | User login, returns JWT                 | Public         |
| Auth     | GET    | `/api/auth/me`                 | Get the logged-in user's data          | Authenticated  |
| Product  | POST   | `/api/products`                | Add a new product                      | Admin          |
| Product  | GET    | `/api/products`                | Get all products                       | Admin          |
| Product  | PUT    | `/api/products/:id`            | Update a product                       | Admin          |
| Product  | DELETE | `/api/products/:id`            | Delete a product                       | Admin          |
| Order    | POST   | `/api/orders`                  | Create a product order                 | Authenticated  |
| Order    | GET    | `/api/orders`                  | Get personal order history             | Authenticated  |
| Order    | GET    | `/api/orders/:id`              | Get details of a specific order        | Authenticated  |
| Order    | PUT    | `/api/orders/:id/status`       | Update order status                    | Admin          |

---
