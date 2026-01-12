import "./Navbar.css";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <svg className="logo-mark" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <circle cx="12" cy="12" r="10" fill="#ffffff" opacity="0.08" />
            <path d="M7 12h10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 8h10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
          </svg>
          <span className="logo-text">Learn<span>Pro</span></span>
        </Link>

        <button
          className={`nav-toggle ${open ? "open" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-hidden={!open}>
          <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>
            About
          </NavLink>

          <NavLink to="/courses" className={linkClass} onClick={() => setOpen(false)}>
            Courses
          </NavLink>

          <NavLink to="/pricing" className={linkClass} onClick={() => setOpen(false)}>
            Pricing
          </NavLink>

          <NavLink to="/my-courses" className={linkClass} onClick={() => setOpen(false)}>
            My Courses
          </NavLink>

          <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>
            Contact
          </NavLink>

          <NavLink to="/cart" className={linkClass} onClick={() => setOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6h15l-1.5 9h-11L6 6z" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
              <circle cx="10" cy="20" r="1" fill="#fff" />
              <circle cx="18" cy="20" r="1" fill="#fff" />
            </svg>
            <span className="cart-count">{cart.length}</span>
          </NavLink>

          <NavLink to="/checkout" className="cta" onClick={() => setOpen(false)}>
            Get Started
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
