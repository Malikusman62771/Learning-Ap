import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Receipt(){
  const [receipt, setReceipt] = useState(null);

  useEffect(()=>{
    try { const raw = JSON.parse(localStorage.getItem('lp_last_receipt') || 'null'); setReceipt(raw); } catch { setReceipt(null); }
  },[]);

  if(!receipt) return (
    <section className="page"><div className="page-container"><h1>No recent purchase</h1><p>It seems there's no recent purchase to show.</p><Link to="/courses" className="btn">Browse Courses</Link></div></section>
  );

  return (
    <section className="page">
      <div className="page-container">
        <h1 className="section-title">Payment Receipt</h1>
        <div className="receipt-card">
          <p><strong>Type:</strong> {receipt.type || receipt.plan?.id}</p>
          <p><strong>Plan:</strong> {receipt.plan?.title || receipt.plan?.id || receipt.planId || '—'}</p>
          <p><strong>Amount:</strong> ${receipt.plan?.price ?? receipt.price ?? '—'}</p>
          <p><strong>Date:</strong> {new Date(receipt.purchasedAt || Date.now()).toLocaleString()}</p>
        </div>

        <div style={{marginTop:16}}>
          <p>We've sent a mock receipt to your email (this is a demo).</p>
          <Link to="/courses" className="primary-btn">Go to courses</Link>
        </div>
      </div>
    </section>
  );
}