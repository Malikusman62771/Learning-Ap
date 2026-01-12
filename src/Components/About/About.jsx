import { useEffect, useState } from "react";
import courses from "../data/courses";

export default function About() {
  const total = courses.length;
  const free = courses.filter((c) => c.price === 0).length;
  const paid = total - free;
  const instructors = [...new Set(courses.map((c) => c.instructor))].length;

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const subscribersKey = "lp_subscribers";

  useEffect(() => {
    // clear status after a short delay
    if (!status) return;
    const t = setTimeout(() => setStatus(""), 3000);
    return () => clearTimeout(t);
  }, [status]);

  const validateEmail = (value) => {
    return /^\S+@\S+\.\S+$/.test(value);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!validateEmail(trimmed)) return setStatus("invalid");

    try {
      const existing = JSON.parse(localStorage.getItem(subscribersKey) || "[]");
      if (existing.includes(trimmed)) return setStatus("exists");
      localStorage.setItem(subscribersKey, JSON.stringify([...existing, trimmed]));
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
    }
  };

  const team = [
    { name: "Ayesha Khan", role: "Head Instructor" },
    { name: "John Doe", role: "Curriculum Lead" },
    { name: "Sara Ali", role: "Product" },
  ];

  const testimonials = [
    { name: "Bilal", text: "Excellent courses — learned a lot and got a new job!" },
    { name: "Mariam", text: "Clear lessons and practical projects. Highly recommended." },
    { name: "Omar", text: "Supportive community and great instructors." },
  ];

  const [tIndex, setTIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextTestimonial = () => setTIndex((i) => (i + 1) % testimonials.length);
  const prevTestimonial = () => setTIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const goToTestimonial = (idx) => setTIndex(idx);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setTIndex((i) => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(id);
  }, [testimonials.length, paused]);

  return (
    <section className="page">
      <div className="page-container">
        <div className="about-hero">
          <div>
            <h1 className="section-title">About LearnPro</h1>
            <p className="section-subtitle">We deliver industry-level online education that helps you build real skills and advance your career — with hands-on projects and expert instructors.</p>
            <p>
              Our mission is to make high-quality technical education accessible and practical. We focus on job-ready courses and mentorship so learners can apply what they learn immediately.
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num">{total}</div>
              <div className="stat-label">Courses</div>
            </div>
            <div className="stat">
              <div className="stat-num">{free}</div>
              <div className="stat-label">Free</div>
            </div>
            <div className="stat">
              <div className="stat-num">{paid}</div>
              <div className="stat-label">Paid</div>
            </div>
            <div className="stat">
              <div className="stat-num">{instructors}</div>
              <div className="stat-label">Instructors</div>
            </div>
          </div>
        </div>

        <h2 className="section-title" style={{ marginTop: 26 }}>Why LearnPro?</h2>
        <div className="features">
          <ul>
            <li>Practical, project-based curriculum</li>
            <li>Mentorship & community support</li>
            <li>Career resources and interview prep</li>
            <li>Flexible learning — study at your pace</li>
          </ul>
        </div>

        <h2 className="section-title">Meet our team</h2>
        <div className="team-grid">
          {team.map((m) => (
            <div key={m.name} className="team-member">
              <div className="avatar">
                <img
                  className="avatar-img"
                  src={`https://i.pravatar.cc/100?u=${encodeURIComponent(m.name)}`}
                  alt={m.name}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <span className="avatar-initials">{m.name.split(" ").map(s => s[0]).slice(0,2).join("")}</span>
              </div>
              <h4>{m.name}</h4>
              <p className="muted">{m.role}</p>
            </div>
          ))}
        </div>

        <h2 className="section-title">What learners say</h2>
        <div className="testimonial" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <p className="testimonial-text">"{testimonials[tIndex].text}"</p>
          <p className="testimonial-author">— {testimonials[tIndex].name}</p>

          <div className="testimonial-controls">
            <button className="btn ghost" onClick={prevTestimonial} aria-label="Previous">‹</button>

            <div className="dots">
              {testimonials.map((_, i) => (
                <button key={i} className={`dot ${i === tIndex ? 'active' : ''}`} onClick={() => goToTestimonial(i)} aria-label={`Go to testimonial ${i + 1}`} />
              ))}
            </div>

            <button className="btn ghost" onClick={nextTestimonial} aria-label="Next">›</button>
          </div>
        </div>

        <h2 className="section-title">Join our newsletter</h2>
        <form className="newsletter-form" onSubmit={handleSubscribe}>
          <input type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="primary-btn" type="submit">Subscribe</button>
        </form>
        {status === "invalid" && <p className="error">Please enter a valid email address.</p>}
        {status === "exists" && <p className="error">You're already subscribed.</p>}
        {status === "success" && <p className="success">Thanks! You're subscribed.</p>}
        {status === "error" && <p className="error">Something went wrong. Try again later.</p>}
      </div>
    </section>
  );
}
