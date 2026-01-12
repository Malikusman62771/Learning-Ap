
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import defaultImg from "../../assets/course-default.svg";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export default function CourseCard({ course, isFavorite = false, onToggleFavorite }) {
  const navigate = useNavigate();
  const { addToCart, isPurchased, getPurchaseRecord, getProgress, subscription } = useCart();
  const active = isPurchased(course.id);
  const record = getPurchaseRecord(course.id);

  const now = Date.now();
  const expired = !!record && record.expiresAt <= now;
  const expiryText = record ? new Date(record.expiresAt).toLocaleString() : null;
  const daysLeft = record ? Math.ceil((record.expiresAt - now) / MS_PER_DAY) : null;

  const subActive = subscription && subscription.expiresAt && subscription.expiresAt > now;
  const subDays = subActive ? Math.ceil((subscription.expiresAt - now) / MS_PER_DAY) : null;
  const subExpiryText = subActive ? new Date(subscription.expiresAt).toLocaleString() : null;

  const progressState = getProgress(course.id);
  const lastViewed = progressState && progressState.lastViewed;

  const [imgSrc, setImgSrc] = useState(course.image || defaultImg);

  return (
    <article className={`course-card ${expired ? 'expired' : ''}`}>
      <div className="thumb" aria-hidden>
        <img
          className="cover"
          src={imgSrc}
          alt={`${course.title} cover`}
          loading="lazy"
          onError={() => setImgSrc(defaultImg)}
        />
        <div className="tag">{course.category}</div>
        <button
          className={`fav ${isFavorite ? "on" : ""}`}
          aria-label="Toggle favorite"
          onClick={(e) => { e.stopPropagation(); onToggleFavorite && onToggleFavorite(course.id); }}
        >
          ♥
        </button>
      </div>

      <div className="card-body">
        <h3 className="title">{course.title}</h3>
        <p className="meta">Instructor: <strong>{course.instructor}</strong> {course.instructorVerified && <span className="verified">✔</span>}</p>
        <p className="desc">{course.description}</p>

        <div className="card-foot">
          <div>
            <p className="price">{course.price === 0 ? "Free" : `$${course.price}`}{active && !expired && <span className="badge purchased">Purchased</span>}</p>

            {subActive && (
              <div className="expiry">Subscribed — Expires in {subDays} day{subDays > 1 ? 's' : ''} — <small>{subExpiryText}</small></div>
            )}

            {!subActive && active && !expired && expiryText && (
              <div className="expiry">Expires in {daysLeft} day{daysLeft > 1 ? 's' : ''} — <small>{expiryText}</small></div>
            )}

            {expired && (
              <div className="expiry"> <span className="badge expired-badge">Expired</span> <small>Expired on {expiryText}</small></div>
            )}
          </div>

          <div className="actions">
            <button className="btn" onClick={() => navigate(`/courses/${course.id}`)}>{expired ? 'View' : 'View'}</button>
            {lastViewed && !expired && (
              <button className="btn" onClick={() => navigate(`/courses/${course.id}`, { state: { resume: true } })}>Resume</button>
            )}
            {course.price > 0 && !active && (
              <button className="btn ghost" onClick={() => addToCart(course)}>Add</button>
            )}

            {expired && course.price > 0 && (
              <button className="btn primary" onClick={() => { addToCart(course); navigate('/cart'); }}>Renew</button>
            )}
          </div>
        </div>
      </div>
      {expired && <div className="expired-overlay" aria-hidden>EXPIRED</div>}
    </article>
  );
}
