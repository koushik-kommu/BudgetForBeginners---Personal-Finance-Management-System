# 💰 Budget for Beginners — Personal Finance Management System

A full-stack web application designed for tracking personal income, expenses, and financial health. Built with **React (Vite)**, **Node.js (Express)**, **MongoDB (Mongoose)**, and **JSON Web Token (JWT) Authentication**.

---

## 🌟 Key Features

- 🔐 **User Authentication**: Secure user registration & login using JWTs and bcrypt password hashing.
- 💳 **Transaction Management**: Add, view, and remove income and expense entries instantly.
- 📊 **Interactive Data Visualization**: Monthly financial breakdown using responsive bar charts (Recharts).
- 📈 **Real-time Financial Summaries**: Dynamic calculation of Total Income, Total Expenses, and Net Balance.
- 🛡️ **Security & Validation**: Robust server-side and client-side input validation, parameter sanitization, and CORS domain restriction.
- ⚡ **Performance Optimized**: Database indexing on user transactions (`{ user: 1, date: -1 }`) and memoized frontend calculations.

---

## 🏗️ Architecture & Project Structure

```
Personal Finance Management System/
├── server/                        # Backend (Express API)
│   ├── config/
│   │   └── db.js                  # Database connection logic
│   ├── controllers/
│   │   ├── authController.js      # Auth business logic (signup/login)
│   │   └── transactionController.js # Transaction CRUD operations
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification & route protection
│   │   └── errorMiddleware.js     # Centralized 404 & error handlers
│   ├── models/
│   │   ├── User.js                # User Mongoose Schema (hashed passwords)
│   │   └── Transaction.js         # Transaction Schema + compound index
│   ├── routes/
│   │   ├── authRoutes.js          # Authentication endpoint routes
│   │   └── transactionRoutes.js   # Transaction endpoint routes
│   ├── utils/
│   │   └── validators.js          # Input validation & sanitization helpers
│   ├── server.js                  # Application entry point
│   ├── .env.example               # Backend environment variables template
│   └── package.json
│
├── client/                        # Frontend (React + Vite)
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js           # Pre-configured Axios instance
│   │   ├── components/
│   │   │   ├── DashboardCards.jsx # Income / Expense / Balance cards
│   │   │   ├── Navbar.jsx         # Navigation bar with user avatar
│   │   │   ├── SpendingChart.jsx  # Recharts monthly overview
│   │   │   ├── TransactionForm.jsx # Controlled form component
│   │   │   ├── TransactionItem.jsx # Single transaction row
│   │   │   └── TransactionList.jsx # Recent transaction list
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global Authentication State
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx      # Main dashboard view
│   │   │   ├── Login.jsx          # Login view
│   │   │   └── Signup.jsx         # Signup view
│   │   ├── App.jsx                # Router & Protected route wrapper
│   │   ├── App.css                # Design system & responsive styles
│   │   └── main.jsx
│   ├── index.html
│   ├── .env.example               # Frontend environment variables template
│   └── package.json
│
├── .gitignore                      # Root Git ignore rule set
└── README.md                       # Project documentation
```

---

## 🛠️ Tech Stack

| Layer | Technology | Key Highlights |
| :--- | :--- | :--- |
| **Frontend** | React 19 + Vite | Fast dev server, component composition |
| **Routing** | React Router DOM | Client-side routing with guarded routes |
| **HTTP Client** | Axios | Interceptor-based JWT header attachment |
| **Data Viz** | Recharts | Declarative SVG bar charts |
| **Backend** | Node.js + Express | RESTful API architecture |
| **Database** | MongoDB + Mongoose | Schema validation & compound indexing |
| **Security** | JWT + bcryptjs | Stateless auth & password hashing |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (Local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Step 1: Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env` in the `server/` directory:
   ```bash
   cp server/.env.example server/.env
   ```
   Update the database connection string and secret key:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/budget_for_beginners
   JWT_SECRET=your_jwt_secret_key_here
   CLIENT_URL=http://localhost:5173
   ```

2. Copy `.env.example` to `.env` in the `client/` directory (optional):
   ```bash
   cp client/.env.example client/.env
   ```

### Step 3: Run the Application

1. **Start the Backend Server**:
   ```bash
   cd server
   npm run dev
   ```
   *Expected output:*
   ```
   Server running on port 5000
   MongoDB Connected: localhost
   ```

2. **Start the Frontend App**:
   In a separate terminal window:
   ```bash
   cd client
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/signup` | ❌ No | Register a new user account |
| `POST` | `/api/auth/login` | ❌ No | Authenticate user & return JWT |
| `GET` | `/api/transactions` | ✅ Yes | Retrieve all transactions for logged-in user |
| `POST` | `/api/transactions` | ✅ Yes | Create a new transaction |
| `DELETE` | `/api/transactions/:id` | ✅ Yes | Delete a specific transaction |

### Example Payloads

#### User Signup (`POST /api/auth/signup`)
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Add Transaction (`POST /api/transactions`)
```json
{
  "title": "Grocery Shopping",
  "amount": 84.50,
  "type": "Expense",
  "category": "Food",
  "date": "2026-08-02"
}
```

---

## 📜 Code Quality & Design Principles

- **DRY (Don't Repeat Yourself)**: Shared input validation helpers and Axios interceptors.
- **KISS (Keep It Simple, Stupid)**: Clean component hierarchy and beginner-friendly readability.
- **Clean Architecture**: Separation of concerns between routes, controllers, middleware, and models.
