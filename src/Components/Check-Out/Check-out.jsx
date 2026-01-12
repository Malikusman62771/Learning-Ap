
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Checkout() {
  const { total, cart, completePurchase } = useCart();
  const navigate = useNavigate();

  const submitHandler = e => {
    e.preventDefault();
    // perform mock payment
    const titles = cart.map(c => c.title).join(', ');
    completePurchase();
    try { localStorage.setItem('lp_last_receipt', JSON.stringify({ type: 'courses', items: cart.map(c=>({ id: c.id, title: c.title, price: c.price })), amount: total, purchasedAt: Date.now() })); } catch {}
    navigate('/receipt');
  };

  return (
    <div className="page-container">
      <h1>Checkout</h1>
      <h2>Total: ${total}</h2>

      <form className="form checkout-form" onSubmit={submitHandler}>
        <label>Card Number
          <input required placeholder="1234  5678  9012  3456" />
        </label>

        <div className="row">
          <label>Card Holder
            <input required placeholder="Full name" />
          </label>
          <label>Expiry
            <input required placeholder="MM/YY" />
          </label>
        </div>

        <button className="primary-btn">Pay ${total}</button>
      </form>
    </div>
  );
}
