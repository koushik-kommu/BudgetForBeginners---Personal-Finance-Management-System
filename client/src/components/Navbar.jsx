// ============================================================
// Navbar.jsx — Top Navigation Bar
// ------------------------------------------------------------
// Shows the app name on the left and a greeting + logout
// button on the right. Simple and functional.
// ============================================================

import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h1 className="navbar-brand">💰 Budget for Beginners</h1>

      {user && (
        <div className="navbar-right">
          <span className="navbar-greeting">Hi, {user.name}</span>
          <button className="btn btn-logout" onClick={handleLogout}>
            Log out
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
