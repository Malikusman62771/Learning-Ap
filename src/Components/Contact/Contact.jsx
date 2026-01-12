

export default function Contact() {
  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      <p className="section-subtitle">
        We’d love to hear from you
      </p>

      <form className="form contact-form">
        <label>Name
          <input required placeholder="Your name" />
        </label>
        <label>Email
          <input required placeholder="you@example.com" />
        </label>
        <label>Message
          <textarea required placeholder="How can we help?" />
        </label>
        <div className="actions">
          <button className="primary-btn">Send Message</button>
          <button type="button" className="btn ghost">Reset</button>
        </div>
      </form>
    </div>
  );
}
