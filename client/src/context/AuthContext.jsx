// ============================================================
// AuthContext.jsx — Global Auth State
// ------------------------------------------------------------
// React Context lets us share the logged-in user's info across
// the entire app WITHOUT passing props down through every
// component. Think of it as a "global variable" but done the
// React way.
//
// We store the user info and token here. Any component can
// access it by calling useAuth().
// ============================================================

import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

// 1. Create the context (an empty container for now)
const AuthContext = createContext();

// 2. A custom hook so components can easily access auth data.
//    Instead of writing useContext(AuthContext) everywhere,
//    they just write useAuth().
export const useAuth = () => useContext(AuthContext);

// 3. The Provider component — wraps the entire app and makes
//    auth data available to all children.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // When the app first loads, check if there's a saved token
  // in localStorage (meaning the user was previously logged in).
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // ---- Login Function ----
  // Sends email + password to the backend. If successful,
  // saves the token and user info in state AND localStorage.
  const login = async (email, password) => {
    const response = await API.post("/auth/login", { email, password });
    const data = response.data;

    setUser({ _id: data._id, name: data.name, email: data.email });
    setToken(data.token);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify({ _id: data._id, name: data.name, email: data.email }));

    return data;
  };

  // ---- Signup Function ----
  // Same idea as login, but creates a new account first.
  const signup = async (name, email, password) => {
    const response = await API.post("/auth/signup", { name, email, password });
    const data = response.data;

    setUser({ _id: data._id, name: data.name, email: data.email });
    setToken(data.token);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify({ _id: data._id, name: data.name, email: data.email }));

    return data;
  };

  // ---- Logout Function ----
  // Clear everything — user is no longer authenticated.
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  // The "value" prop is what all child components can access.
  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
