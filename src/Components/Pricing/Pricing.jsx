import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Pricing() {
  const { purchaseSubscription, subscription, expireAllPurchases, cancelSubscription } = useCart();
  const navigate = useNavigate();
  const [toast, setToast] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [method, setMethod] = useState('card');
  const [cardName, setCardName] = useState('');
  const [paymentAccount, setPaymentAccount] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const openModal = (plan) => { setSelectedPlan(plan); setModalOpen(true); setError(''); setMethod('card'); setCardName(''); setPaymentAccount(''); };
  const startRenew = (plan) => {
    // Immediately cancel/expire all per-course access and cancel subscription
    expireAllPurchases();
    cancelSubscription();
    setToast('All course access has been cancelled. Purchase a new plan to restore access.');
    setTimeout(() => setToast(''), 3000);
  };

  const processPayment = async (e) => {
    e && e.preventDefault && e.preventDefault();
    setError('');
    // Validate required fields
    if (!cardName || !paymentAccount) { setError('Please enter cardholder name and payment details'); return; }

    // method-specific validation
    if (method === 'card' || method === 'bank') {
      if (!/^[0-9]{13}$/.test(paymentAccount)) { setError('Account number must be 13 digits'); return; }
    } else if (method === 'jazzcash' || method === 'easypaisa') {
      if (!/^[0-9]{10,12}$/.test(paymentAccount)) { setError('Please enter a valid phone number (10-12 digits)'); return; }
    }

    setProcessing(true);
    // simulate payment
    await new Promise(r => setTimeout(r, 900));
    try {
      purchaseSubscription(selectedPlan.id, selectedPlan.price, selectedPlan.days);
      setToast(`Payment successful — subscribed to ${selectedPlan.title}`);
      setModalOpen(false);
      setTimeout(() => { setToast(''); navigate('/receipt'); }, 800);
    } catch (err) {
      setError('Payment failed, try again');
    } finally {
      setProcessing(false);
    }
  }; 

  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const daysRemaining = (expiresAt) => Math.max(0, Math.ceil((expiresAt - Date.now()) / MS_PER_DAY));

  const plans = [
    { id: 'monthly', title: 'Monthly Access', price: 39, desc: 'Access to core courses, 2 premium per month', days: 30 },
    { id: 'annual', title: 'Annual Pro', price: 399, desc: 'Best value — access to all courses for a year', days: 365 },
    { id: 'lifetime', title: 'Lifetime Elite', price: 499, desc: 'Lifetime access & priority support', days: 36500 }
  ];

  // fallback: open payment modal
  const buy = (plan) => { openModal(plan); };

  const isActive = subscription && subscription.expiresAt && subscription.expiresAt > Date.now();

  return (
    <section className="page">
      <div className="page-container">
        <h1 className="section-title">Pricing Plans</h1>
        <p className="section-subtitle">Choose a plan that fits your goals — try monthly, or go lifetime for best value.</p>

        {isActive && (
          <div className="sub-status">
            Active plan: <strong>{subscription.planId}</strong> — Expires in <strong>{daysRemaining(subscription.expiresAt)} day{daysRemaining(subscription.expiresAt) !== 1 ? 's' : ''}</strong> (on {new Date(subscription.expiresAt).toLocaleDateString()})
          </div>
        )}

        <div className="pricing-grid">
          {plans.map((p) => (
            <div key={p.id} className={`price-card ${isActive && subscription.planId === p.id ? 'featured' : ''}`}>
              {isActive && subscription.planId === p.id && (
                <div className="active-badge">Active • {daysRemaining(subscription.expiresAt)}d</div>
              )}

              <div className="price-head">
                <h3>{p.title}</h3>
                <p className="muted">{p.desc}</p>
              </div>

              <div className="price-main">
                <div className="amount">${p.price}</div>
                <div className="period">{p.id === 'monthly' ? '/mo' : p.id === 'annual' ? '/yr' : 'one-time'}</div>
              </div>

              <div className="price-actions">
                <button className="primary-btn" onClick={() => (isActive && subscription && subscription.planId === p.id) ? startRenew(p) : openModal(p)}>{isActive && subscription && subscription.planId === p.id ? 'Renew' : 'Subscribe'}</button>
                {p.id === 'monthly' && <button className="btn ghost">Start 7-day trial</button>}
              </div>
            </div>
          ))}
        </div>

        {modalOpen && (
          <div className="modal-overlay" onClick={() => !processing && setModalOpen(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>Payment — {selectedPlan?.title}</h3>
              <form onSubmit={processPayment}>
                <div className="field">
                  <label>Cardholder name</label>
                  <input value={cardName} onChange={(e)=>setCardName(e.target.value)} placeholder="Name on card" />
                </div>
                {(method === 'card' || method === 'bank') && (
                  <div className="field">
                    <label>Account number (13 digits)</label>
                    <input value={paymentAccount} onChange={(e)=>setPaymentAccount(e.target.value.replace(/\D/g,''))} placeholder="e.g. 1234567890123" />
                  </div>
                )}

                {(method === 'jazzcash' || method === 'easypaisa') && (
                  <div className="field">
                    <label>Mobile number</label>
                    <input value={paymentAccount} onChange={(e)=>setPaymentAccount(e.target.value.replace(/\D/g,''))} placeholder="e.g. 03001234567" />
                  </div>
                )}

                <div className="field">
                  <label>Payment method</label>
                  <div className="payment-methods">
                    {['Card','JazzCash','EasyPaisa','Bank'].map((m)=>(
                      <button key={m} type="button" className={`pm ${method===m.toLowerCase()? 'active' : ''}`} onClick={()=>{ setMethod(m.toLowerCase()); setPaymentAccount(''); }}>{m}</button>
                    ))}
                  </div>
                </div>

                {error && <div className="error">{error}</div>}

                <div className="row" style={{marginTop:12, gap:8}}>
                  <button className="primary-btn" disabled={processing} type="submit">{processing ? 'Processing…' : `Pay $${selectedPlan?.price}`}</button>
                  <button className="btn ghost" type="button" disabled={processing} onClick={()=>setModalOpen(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
      </div>
    </section>
  );
}