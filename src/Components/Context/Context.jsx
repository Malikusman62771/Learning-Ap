import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

const EXPIRY_DAYS = 365; // default expiry window for purchases
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [purchases, setPurchases] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("lp_purchases") || "[]");
      const now = Date.now();
      // Normalize older formats (IDs) but keep history (don't remove expired entries)
      const normalized = raw
        .map((it) => {
          if (typeof it === "number") {
            return { id: it, purchasedAt: now, expiresAt: now + EXPIRY_DAYS * MS_PER_DAY };
          }
          if (it && it.id) return it;
          return null;
        })
        .filter(Boolean);
      return normalized;
    } catch {
      return [];
    }
  });

  useEffect(() => {
    // persist full purchase history (we keep expired records to show 'Expired')
    localStorage.setItem("lp_purchases", JSON.stringify(purchases));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [purchases]);

  const addToCart = (course) => {
    if (!cart.find((c) => c.id === course.id)) {
      setCart([...cart, course]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  const total = cart.reduce((sum, c) => sum + c.price, 0);

  const completePurchase = () => {
    const now = Date.now();
    const expiry = now + EXPIRY_DAYS * MS_PER_DAY;
    // Build map with latest expiry for each id (keep history entries by replacing entries)
    const map = new Map();
    purchases.forEach((p) => {
      map.set(p.id, p);
    });

    // Add new purchases or refresh expiry for existing ones
    cart.forEach((c) => {
      map.set(c.id, { id: c.id, purchasedAt: now, expiresAt: expiry });
    });

    const updated = Array.from(map.values());
    setPurchases(updated);
    setCart([]);
  };

  const purchaseCourse = (id, days = EXPIRY_DAYS) => {
    const now = Date.now();
    const expiry = now + days * MS_PER_DAY;
    setPurchases((prev) => {
      // replace or add
      const others = prev.filter((p) => p.id !== id);
      return [...others, { id, purchasedAt: now, expiresAt: expiry }];
    });
  };

  // Subscriptions (simple mock): can buy a plan with expiry
  const [subscription, setSubscription] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lp_subscription') || 'null'); } catch { return null; }
  });

  useEffect(() => {
    localStorage.setItem('lp_subscription', JSON.stringify(subscription));
  }, [subscription]);

  const purchaseSubscription = (planId, price, days = EXPIRY_DAYS) => {
    const now = Date.now();
    const expiresAt = now + days * MS_PER_DAY;
    const sub = { planId, price, purchasedAt: now, expiresAt };
    setSubscription(sub);
    // also create a receipt entry in localStorage
    try {
      localStorage.setItem('lp_last_receipt', JSON.stringify({ type: 'subscription', planId, price, purchasedAt: now }));
    } catch {}
  };

  const isPurchased = (id) => {
    const now = Date.now();
    // If user has an active subscription, they have access to all courses
    if (subscription && subscription.expiresAt > now) return true;
    return purchases.some((p) => p.id === id && p.expiresAt > now);
  };

  const isExpired = (id) => {
    const now = Date.now();
    const rec = purchases.find((p) => p.id === id);
    return !!rec && rec.expiresAt <= now;
  };

  const getPurchase = (id) => {
    // returns active purchase only, else undefined
    const now = Date.now();
    return purchases.find((p) => p.id === id && p.expiresAt > now);
  };

  const getPurchaseRecord = (id) => purchases.find((p) => p.id === id) || null;

  // Progress tracking: store lecture completion and lastViewed lecture per course
  const [progress, setProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lp_progress') || '{}'); } catch { return {}; }
  });

  useEffect(() => {
    try { localStorage.setItem('lp_progress', JSON.stringify(progress)); } catch {}
  }, [progress]);

  const toggleLectureComplete = (courseId, lectureId) => {
    setProgress((p) => {
      const cur = new Set(p[courseId] ? p[courseId].completed : []);
      if (cur.has(lectureId)) cur.delete(lectureId); else cur.add(lectureId);
      return { ...p, [courseId]: { ...(p[courseId]||{}), completed: Array.from(cur), lastViewed: lectureId } };
    });
  };

  const setLastViewed = (courseId, lectureId) => {
    setProgress((p) => ({ ...p, [courseId]: { ...(p[courseId]||{}), lastViewed: lectureId } }));
  };

  const getProgress = (courseId) => {
    return progress[courseId] || { completed: [], lastViewed: null };
  };

  // receipts array helper
  const pushReceipt = (r) => {
    try {
      const raw = JSON.parse(localStorage.getItem('lp_receipts') || '[]');
      const id = r.id || r.purchasedAt || Date.now();
      const receipt = { id, ...r };
      raw.unshift(receipt);
      localStorage.setItem('lp_receipts', JSON.stringify(raw));
      localStorage.setItem('lp_last_receipt', JSON.stringify(receipt));
    } catch {}
  };

  // expire all per-course purchases immediately (used before renew)
  const expireAllPurchases = () => {
    const now = Date.now();
    setPurchases(prev => prev.map(p => ({ ...p, expiresAt: now - 1000 })));
  };

  // cancel or remove the active subscription (used when Renew is clicked)
  const cancelSubscription = () => {
    const now = Date.now();
    setSubscription(null);
    try { pushReceipt({ type: 'subscription_cancel', canceledAt: now }); } catch {}
  };

  // update completePurchase and purchaseSubscription to push receipts
  const completePurchaseWithReceipt = () => {
    const now = Date.now();
    const expiry = now + EXPIRY_DAYS * MS_PER_DAY;
    const map = new Map();
    purchases.forEach((p) => { map.set(p.id, p); });
    cart.forEach((c) => { map.set(c.id, { id: c.id, purchasedAt: now, expiresAt: expiry }); });
    const updated = Array.from(map.values());
    setPurchases(updated);

    // create receipt
    try {
      const items = cart.map(c => ({ id: c.id, title: c.title, price: c.price }));
      const receipt = { type: 'courses', items, amount: total, purchasedAt: now };
      pushReceipt(receipt);
    } catch {}

    setCart([]);
  };

  const purchaseSubscriptionWithReceipt = (planId, price, days = EXPIRY_DAYS) => {
    const now = Date.now();
    const expiresAt = now + days * MS_PER_DAY;
    const sub = { planId, price, purchasedAt: now, expiresAt };
    setSubscription(sub);
    try { pushReceipt({ type: 'subscription', planId, price, purchasedAt: now }); } catch {}
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, total, purchases, completePurchase: completePurchaseWithReceipt, isPurchased, getPurchase, getPurchaseRecord, isExpired, purchaseCourse, subscription, purchaseSubscription: purchaseSubscriptionWithReceipt, progress, toggleLectureComplete, setLastViewed, getProgress, expireAllPurchases, cancelSubscription, pushReceipt }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
