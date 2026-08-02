import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  return (
    <header className="navbar-header">
      <nav className="navbar container">
        <div className="navbar-brand">
          <span className="brand-icon">💰</span>
          <span className="brand-title">Budget for Beginners</span>
        </div>

        {user && (
          <div className="navbar-right">
            <div className="user-profile">
              <span className="avatar-badge">{getInitial(user.name)}</span>
              <span className="navbar-greeting">Hi, {user.name}</span>
            </div>
            <button className="btn btn-logout" onClick={handleLogout} aria-label="Log out">
              Log out
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

