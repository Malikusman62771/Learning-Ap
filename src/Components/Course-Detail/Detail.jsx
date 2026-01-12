
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import courses from "../data/courses";
import { useCart } from "../../context/CartContext";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isPurchased, getPurchaseRecord, isExpired } = useCart();
  const course = courses.find(c => c.id === Number(id));

  const [started, setStarted] = useState(false);
  const [active, setActive] = useState(null);
  const [toast, setToast] = useState('');

  const location = useLocation();

  const { toggleLectureComplete, getProgress, setLastViewed } = useCart();
  const progressState = getProgress(course.id);

  useEffect(() => {
    if (location && location.state && location.state.resume) {
      setStarted(true);
      if (progressState && progressState.lastViewed) {
        setActive(progressState.lastViewed);
        setToast(`Resumed at lecture ${progressState.lastViewed}`);
      } else {
        setToast('Resumed — starting from the first lecture');
      }
      // clear navigation state so a refresh doesn't keep resuming
      try { window.history.replaceState({}, document.title, window.location.pathname); } catch {}
      const t = setTimeout(() => setToast(''), 2000);
      return () => clearTimeout(t);
    }
  }, [location, progressState]);

  const lectures = useMemo(() => {
    if (course.lessons && course.lessons.length) {
      return course.lessons.map((l, i) => ({
        id: i + 1,
        title: l.title || `Lecture ${i + 1}`,
        content: l.content || l.summary || ""
      }));
    }

    return Array.from({ length: 6 }).map((_, i) => ({
      id: i + 1,
      title: `Lecture ${i + 1}: ${course.title} — Part ${i + 1}`,
      content: `This is a short summary for lecture ${i + 1} of the course "${course.title}". Here you'll find explanations, examples, and suggested exercises to practise the topic covered in this lecture.`
    }));
  }, [course]);

  if (!course) return <p>Course not found</p>;

  const purchased = isPurchased(course.id);
  const record = getPurchaseRecord(course.id);
  const expired = isExpired(course.id);
  const expiryText = record ? new Date(record.expiresAt).toLocaleString() : null;

  return (
    <div className="page-container">
      <div className="detail-grid">
        <div className="detail-media">
          <div className="thumb-large" aria-hidden>
            <div className="tag">{course.category}</div>
          </div>
        </div>

        <div className="detail-content">
          <h1 className="detail-title">{course.title}</h1>
          <p className="section-subtitle">{course.description}</p>

          <div className="meta">
            <p><strong>Instructor:</strong> {course.instructor} {course.instructorVerified && <span className="verified">✔ Instructor verified</span>}</p>
            <p><strong>Category:</strong> <span className="badge">{course.category}</span></p>
          </div>

          <div className="detail-actions">
            <p className="price">{course.price === 0 ? "Free" : `$${course.price}`}{purchased && !expired && <span className="badge purchased">Purchased</span>}{expired && <span className="badge expired-badge">Expired</span>}</p>

            {expired ? (
              <div className="expired-help">
                <p className="muted">Your access expired on {expiryText}.</p>
                <div className="row">
                  <button className="primary-btn" onClick={() => { addToCart(course); navigate('/cart'); }}>Renew / Buy Again</button>
                </div>
              </div>
            ) : ((course.price === 0 || purchased) ? (
              <>
                <button className="primary-btn" onClick={() => { setStarted(true); if (progressState && progressState.lastViewed) setActive(progressState.lastViewed); }}>Start Learning</button>
                {started && (
                  <button className="btn ghost" onClick={() => { setStarted(false); setActive(null); }}>Close Lessons</button>
                )}
              </>
            ) : (
              <button className="primary-btn" onClick={() => addToCart(course)}>Add to Cart</button>
            ))}
          </div>

          {started && (
            <section className="lectures">
              <h3>Course Content</h3>
              <p className="muted">{lectures.length} lessons — start where you left off</p>

              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${Math.round((progressState.completed.length / lectures.length) * 100)}%` }} />
                <div className="progress-label">{progressState.completed.length}/{lectures.length} completed</div>
              </div>

              <ul className="lecture-list">
                {lectures.map((lec) => {
                  const done = (progressState.completed || []).includes(lec.id);
                  return (
                    <li key={lec.id} className={`lecture-item ${active === lec.id ? 'open' : ''} ${done ? 'done' : ''}`}>
                      <div className="lecture-head">
                        <strong>{lec.title}</strong>
                        <div>
                          <button className="btn ghost" onClick={() => { setActive(active === lec.id ? null : lec.id); setLastViewed(course.id, lec.id); }}>
                            {active === lec.id ? 'Hide' : 'Read'}
                          </button>
                          <button className={`btn ${done ? 'primary' : 'ghost'}`} onClick={() => toggleLectureComplete(course.id, lec.id)}>
                            {done ? 'Completed' : 'Mark complete'}
                          </button>
                        </div>
                      </div>

                      {active === lec.id && (
                        <div className="lecture-content">
                          <p>{lec.content}</p>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
