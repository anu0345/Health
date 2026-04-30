import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.id]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ fname: "", lname: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section id="contact">
      <div className="contact-accent" />
      <div className="container">
        <div className="section-header scroll-reveal">
          <p className="section-eyebrow">Reach Out</p>
          <h2 className="section-title">Get in <em>Touch with Us</em></h2>
          <p className="section-sub">Whether you want to volunteer, donate, or seek our services — we're here for you.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info scroll-reveal">
            {[
              { icon: "fa-map-marker-alt", label: "Address", val: <>Shree Akshai Healthcare Foundation,<br />Coimbatore, Tamil Nadu, India – 641001</> },
              { icon: "fa-phone", label: "Phone", val: "+91 98765 43210" },
              { icon: "fa-envelope", label: "Email", val: "info@safhe.org" },
              { icon: "fa-clock", label: "Working Hours", val: "Mon – Sat: 9:00 AM – 6:00 PM" },
            ].map((c) => (
              <div className="contact-info-item" key={c.label}>
                <div className="ci-icon"><i className={`fas ${c.icon}`} /></div>
                <div><strong>{c.label}</strong><p>{c.val}</p></div>
              </div>
            ))}
            <div className="map-embed">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125326.28396014396!2d76.89518!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1680000000000"
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="SAFHE Location"
              />
            </div>
          </div>

          <div className="contact-form-wrap scroll-reveal">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fname">First Name</label>
                  <input type="text" id="fname" placeholder="Ravi" required value={form.fname} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="lname">Last Name</label>
                  <input type="text" id="lname" placeholder="Kumar" required value={form.lname} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="you@email.com" required value={form.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" value={form.subject} onChange={handleChange}>
                  <option value="">Select a topic</option>
                  <option>Volunteer with Us</option>
                  <option>Donation Enquiry</option>
                  <option>Medical Assistance</option>
                  <option>Partnership / Collaboration</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" rows="5" placeholder="How can we help you?" required value={form.message} onChange={handleChange} />
              </div>
              <button type="submit" className="btn btn-primary full-width">
                <i className="fas fa-paper-plane" /> Send Message
              </button>
              {success && (
                <div className="form-success show">
                  <i className="fas fa-circle-check" /> Thank you! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}