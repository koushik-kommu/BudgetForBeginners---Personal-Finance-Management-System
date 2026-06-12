// ============================================================
// App.jsx — Root Component (Routing)
// ------------------------------------------------------------
// This is the top-level component. It sets up:
// 1. AuthProvider — so every component can access login state
// 2. React Router — so we can navigate between pages
// 3. Route protection — dashboard only accessible when logged in
//
// Interview tip: We use a simple ternary check (token ? ...)
// instead of a separate PrivateRoute component. This keeps
// things beginner-friendly while still being secure.
// ============================================================

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import "./App.css";

// ---- PrivateRoute ----
// A wrapper that checks if the user is logged in.
// If yes, render the page. If no, redirect to login.
const PrivateRoute = ({ children }) => {
  const { token, loading } = useAuth();

  // While we're checking localStorage for a saved token,
  // show nothing (prevents a flash of the login page)
  if (loading) return null;

  return token ? children : <Navigate to="/login" />;
};

// ---- PublicRoute ----
// If the user is already logged in, redirect them to the
// dashboard instead of showing login/signup again.
const PublicRoute = ({ children }) => {
  const { token, loading } = useAuth();

  if (loading) return null;

  return token ? <Navigate to="/" /> : children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes — only visible when NOT logged in */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />

          {/* Protected route — only visible when logged in */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
