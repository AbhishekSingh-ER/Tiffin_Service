import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Contact.css";

const CONTACT_INFO = [
  {
    icon: "📍",
    title: "Our Address",
    lines: ["123, Food Street, Banjara Hills", "Hyderabad, Telangana - 500081"],
  },
  {
    icon: "📞",
    title: "Phone Number",
    lines: ["+91 98765 43210", "+91 91234 56789"],
  },
  {
    icon: "✉️",
    title: "Email Address",
    lines: ["support@tiffinservice.in", "orders@tiffinservice.in"],
  },
  {
    icon: "🕐",
    title: "Working Hours",
    lines: ["Mon – Sat: 8:00 AM – 10:00 PM", "Sunday: 9:00 AM – 8:00 PM"],
  },
];

export default function Contact() {
  const [form, setForm]       = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]     = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in Name, Email and Message.");
      return;
    }
    // TODO: connect to backend email API later
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="contact-page">

        {/* Header */}
        <div className="contact-page__header">
          <p className="contact-page__label">📬 We'd love to hear from you</p>
          <h1 className="contact-page__title">Contact Us</h1>
          <p className="contact-page__subtitle">
            Have a question or feedback? We're here to help!
          </p>
        </div>

        <div className="contact-layout">

          {/* Left — Contact Info */}
          <div className="contact-info">
            {CONTACT_INFO.map((item) => (
              <div key={item.title} className="contact-info__card">
                <div className="contact-info__icon">{item.icon}</div>
                <div>
                  <h3 className="contact-info__title">{item.title}</h3>
                  {item.lines.map((line, i) => (
                    <p key={i} className="contact-info__line">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="contact-map">
              <div className="contact-map__inner">
                <span>📍</span>
                <p>Hyderabad, Telangana</p>
                <small>Google Map will be embedded here</small>
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="contact-form-card">
            <h2 className="contact-form__title">Send Us a Message</h2>

            {submitted ? (
              <div className="contact-success">
                <span>✅</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>

                {error && <div className="contact-error">{error}</div>}

                <div className="contact-row">
                  <div className="contact-field">
                    <label>Full Name *</label>
                    <input name="name" placeholder="Your full name"
                      value={form.name} onChange={handleChange} />
                  </div>
                  <div className="contact-field">
                    <label>Phone Number</label>
                    <input name="phone" placeholder="Your phone number"
                      value={form.phone} onChange={handleChange} />
                  </div>
                </div>

                <div className="contact-field">
                  <label>Email Address *</label>
                  <input name="email" type="email" placeholder="Your email address"
                    value={form.email} onChange={handleChange} />
                </div>

                <div className="contact-field">
                  <label>Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">Select a subject</option>
                    <option>Order Issue</option>
                    <option>Subscription Query</option>
                    <option>Delivery Problem</option>
                    <option>Payment Issue</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label>Message *</label>
                  <textarea name="message" placeholder="Write your message here..."
                    rows={5} value={form.message} onChange={handleChange} />
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message →
                </button>

              </form>
            )}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
