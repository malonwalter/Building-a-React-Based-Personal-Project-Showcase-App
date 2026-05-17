import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          Mahlon Coffee Shop!
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/admin">Admin</Link>
        </nav>

        <Link to="/shop">
          <button className="nav-btn">Order Now</button>
        </Link>
      </div>
    </header>
  );
}