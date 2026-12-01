import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="store-footer">
      <div className="store-shell store-footer-inner">
        <Link to="/" className="store-brand">Food<span>Express</span></Link>
        <nav aria-label="Footer navigation">
          <Link to="/menu">Menu</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      </div>
    </footer>
  );
}
