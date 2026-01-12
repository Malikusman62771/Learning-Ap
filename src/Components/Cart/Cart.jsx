
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p className="empty">Your cart is currently empty.</p>
      ) : null}

      {cart.map(c => (
        <div key={c.id} className="cart-item">
          <div className="item-info">
            <h4>{c.title}</h4>
            <p className="muted">Instructor: {c.instructor}</p>
          </div>

          <div className="item-actions">
            <p className="price">${c.price}</p>
            <button className="btn ghost" onClick={() => removeFromCart(c.id)}>Remove</button>
          </div>
        </div>
      ))}

      <div className="cart-footer">
        <h3>Total: ${total}</h3>
        {cart.length > 0 && (
          <button className="primary-btn" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
        )}
      </div>
    </div>
  );
}
