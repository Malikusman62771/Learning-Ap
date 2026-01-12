import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import courses from '../data/courses';

export default function MyCourses(){
  const { purchases, isExpired, addToCart, getProgress } = useCart();
  const navigate = useNavigate();

  const purchasedCourses = useMemo(() => {
    return purchases.map(p => ({ ...courses.find(c=>c.id===p.id), purchase: p, lessons: (courses.find(c=>c.id===p.id) || {}).lessons || [] })).filter(Boolean).map(pc => {
      const prog = getProgress(pc.id);
      const completed = (prog && prog.completed) || [];
      const lastViewed = (prog && prog.lastViewed) || null;
      const total = pc.lessons ? pc.lessons.length : 6;
      const pct = Math.round((completed.length / total) * 100);
      return { ...pc, progressCount: completed.length, progressPct: pct, lastViewed };
    });
  }, [purchases]);

  return (
    <section className="page">
      <div className="page-container">
        <h1 className="section-title">My Courses</h1>
        <p className="section-subtitle">Courses you purchased or have access to.</p>

        {purchasedCourses.length === 0 ? (
          <p>You have not purchased any courses yet.</p>
        ) : (
          <div className="mycourses-grid">
            {purchasedCourses.map((c) => (
              <div key={c.id} className={`mycourse-card ${isExpired(c.id) ? 'expired' : ''}`}>
                <div className="mc-head">
                  <h3>{c.title}</h3>
                  <div className="mc-meta">Instructor: <strong>{c.instructor}</strong></div>
                </div>

                <div className="mc-body">
                  <p className="muted">{c.description}</p>
                  <div className="mc-progress">Progress: <strong>{c.progressPct}%</strong></div>
                </div>

                <div className="mc-foot">
                  {isExpired(c.id) ? (
                    <button className="btn" onClick={() => { addToCart(c); window.location.href = '/cart'; }}>Renew</button>
                  ) : (
                    <>
                      {c.lastViewed ? (
                        <button className="primary-btn" onClick={() => navigate(`/courses/${c.id}`, { state: { resume: true } })}>Resume</button>
                      ) : (
                        <button className="primary-btn" onClick={() => navigate(`/courses/${c.id}`)}>Continue</button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}