import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="store-nav">
      <nav className="store-shell store-nav-inner" aria-label="Main navigation">
        <Link to="/" className="store-brand">Food<span>Express</span></Link>
        <div className="store-nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          {user ? <NavLink to="/profile">Profile</NavLink> : <NavLink to="/login">Sign in</NavLink>}
          {user && <button type="button" onClick={logout}>Log out</button>}
          <NavLink to="/cart" className="store-cart-link">Cart <span>{totalItems}</span></NavLink>
        </div>
      </nav>
    </header>
  );
}
