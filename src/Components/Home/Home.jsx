
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Learn Skills That Matter <br />
            Build Your Future Online
          </h1>
          <p>
            Join thousands of learners and gain real-world skills with
            expert-led free and premium courses.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="btn-primary">
              Browse Courses
            </Link>
            <Link to="/about" className="btn-outline">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats">
        <div className="stat-box">
          <h2>10K+</h2>
          <p>Students</p>
        </div>
        <div className="stat-box">
          <h2>150+</h2>
          <p>Courses</p>
        </div>
        <div className="stat-box">
          <h2>20+</h2>
          <p>Instructors</p>
        </div>
        <div className="stat-box">
          <h2>95%</h2>
          <p>Satisfaction</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2>Popular Categories</h2>
        <div className="category-grid">
          <div className="category-card">Web Development</div>
          <div className="category-card">Backend Development</div>
          <div className="category-card">UI / UX Design</div>
          <div className="category-card">Data Science</div>
          <div className="category-card">Mobile Apps</div>
          <div className="category-card">Programming Basics</div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <h2>Why Choose Our Platform</h2>
        <div className="why-grid">
          <div className="why-card">
            <h3>Expert Instructors</h3>
            <p>
              Learn from professionals with real industry experience.
            </p>
          </div>
          <div className="why-card">
            <h3>Flexible Learning</h3>
            <p>
              Learn anytime, anywhere at your own pace.
            </p>
          </div>
          <div className="why-card">
            <h3>Affordable Pricing</h3>
            <p>
              Free courses available and premium courses at fair prices.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Start Learning Today</h2>
        <p>Upgrade your skills and boost your career.</p>
        <Link to="/courses" className="btn-primary">
          Get Started
        </Link>
      </section>

    </div>
  );
}
