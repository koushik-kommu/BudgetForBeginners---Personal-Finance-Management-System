# Budget for Beginners

A full-stack web app for tracking your daily income and expenses. Built with **React**, **Node.js/Express**, **MongoDB**, and **JWT authentication**.

---

## How It Works (Quick Overview)

1. A user creates an account (signup) or logs in.
2. After login, they land on a **dashboard** showing their income, expenses, and balance.
3. They can **add** new transactions (income or expense), **view** their history, and **delete** entries.
4. A **bar chart** visualizes monthly spending vs income at a glance.

---

## Project Structure

```
BudgetForBeginners_Final/
├── server/                    # Backend (Node.js + Express)
│   ├── config/db.js           # MongoDB connection
│   ├── middleware/authMiddleware.js  # JWT route protection
│   ├── models/
│   │   ├── User.js            # User schema (name, email, hashed password)
│   │   └── Transaction.js     # Transaction schema (title, amount, type, category, date)
│   ├── controllers/
│   │   ├── authController.js  # Signup & login logic
│   │   └── transactionController.js  # CRUD for transactions
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── transactionRoutes.js  # Transaction endpoints
│   ├── server.js              # Entry point
│   └── .env                   # Environment variables
│
├── client/                    # Frontend (React via Vite)
│   └── src/
│       ├── api/axios.js       # Pre-configured Axios with JWT interceptor
│       ├── context/AuthContext.jsx  # Global auth state (React Context)
│       ├── pages/
│       │   ├── Login.jsx      # Login form
│       │   ├── Signup.jsx     # Signup form
│       │   └── Dashboard.jsx  # Main dashboard (composes all components)
│       ├── components/
│       │   ├── Navbar.jsx     # Top navigation bar
│       │   ├── DashboardCards.jsx  # Income/Expense/Balance summary cards
│       │   ├── TransactionForm.jsx # Form to add transactions
│       │   ├── TransactionList.jsx # List of transactions
│       │   ├── TransactionItem.jsx # Single transaction row
│       │   └── SpendingChart.jsx   # Monthly bar chart (Recharts)
│       ├── App.jsx            # Routing + auth guards
│       └── App.css            # All styles
│
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher) — [Download here](https://nodejs.org/)
- **MongoDB** — Either [install locally](https://www.mongodb.com/docs/manual/installation/) or use [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier)

### Step 1: Clone and install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Step 2: Configure the backend

Open `server/.env` and update if needed:

```
MONGO_URI=mongodb://localhost:27017/budget_for_beginners
JWT_SECRET=my_super_secret_key_change_this
PORT=5000
```

> If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### Step 3: Start the backend

```bash
cd server
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

### Step 4: Start the frontend

In a **new terminal**:

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Endpoints

| Method   | Endpoint               | Auth Required | Description               |
|----------|------------------------|:------------:|---------------------------|
| `POST`   | `/api/auth/signup`     | No           | Register a new user       |
| `POST`   | `/api/auth/login`      | No           | Login, receive JWT token  |
| `GET`    | `/api/transactions`    | Yes          | Get all user transactions |
| `POST`   | `/api/transactions`    | Yes          | Add a new transaction     |
| `DELETE` | `/api/transactions/:id`| Yes          | Delete a transaction      |

### Request/Response Examples

**Signup:**
```json
POST /api/auth/signup
Body: { "name": "Raj", "email": "raj@example.com", "password": "123456" }
Response: { "_id": "...", "name": "Raj", "email": "raj@example.com", "token": "jwt..." }
```

**Add Transaction:**
```json
POST /api/transactions
Headers: { "Authorization": "Bearer <token>" }
Body: { "title": "Groceries", "amount": 45.50, "type": "Expense", "category": "Food" }
Response: { "_id": "...", "title": "Groceries", "amount": 45.5, "type": "Expense", ... }
```

---

## Tech Stack

| Layer      | Technology        | Why                                    |
|------------|-------------------|----------------------------------------|
| Frontend   | React + Vite      | Fast dev server, component-based UI    |
| Routing    | React Router DOM  | Standard client-side routing           |
| HTTP       | Axios             | Cleaner than fetch, supports interceptors |
| Charts     | Recharts          | Simple, declarative chart library      |
| Backend    | Express.js        | Minimal, flexible Node.js framework    |
| Database   | MongoDB + Mongoose| Document-based, flexible schemas       |
| Auth       | JWT + bcryptjs    | Stateless auth, secure password storage|
