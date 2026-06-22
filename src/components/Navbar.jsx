import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">🌸 MindCanvas</h2>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/journal">Journal</Link>
        </li>

        <li>
          <Link to="/timeline">Timeline</Link>
        </li>

        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        {/* AUTH LINKS */}
        <li>
          <Link to="/login">Login</Link>
        </li>

        <li>
          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;