/* Contact Page */
import { useState } from 'react';
import api from '../api';
import './Contact.css';

const INITIAL_FORM = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success'|'error', message }

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post('/api/contact', form);
      showToast('success', data.message || 'Message sent! I\'ll get back to you soon.');
      setForm(INITIAL_FORM);
    } catch (err) {
      const errMsg =
        err.response?.data?.errors?.[0] ||
        err.response?.data?.message ||
        'Something went wrong. Please try again.';
      showToast('error', errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? My inbox is always open.
          </p>
        </div>

        <div className="contact__grid">
          {/* Info panel */}
          <div className="contact__info">
            <div className="contact__info-card card">
              <h3 className="contact__info-title">Let's Talk</h3>
              <p className="contact__info-text">
                I'm currently open to internship opportunities and part-time
                freelance work. Whether you have a question, a project idea, or
                just want to connect. feel free to reach out!
              </p>

              <div className="contact__info-items">
                <div className="contact__info-item">
                  <span className="contact__info-icon">📧</span>
                  <div>
                    <p className="contact__info-label">Email</p>
                    <a href="mailto:kurj@africau.edu">kurj@africau.edu</a>
                  </div>
                </div>
                <div className="contact__info-item">
                  <span className="contact__info-icon">📍</span>
                  <div>
                    <p className="contact__info-label">Location</p>
                    <p>Mutare, Zimbabwe</p>
                  </div>
                </div>
                <div className="contact__info-item">
                  <span className="contact__info-icon">⏱️</span>
                  <div>
                    <p className="contact__info-label">Response Time</p>
                    <p>Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="contact__form card" onSubmit={handleSubmit} noValidate>
            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__label">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                className="contact__input"
                placeholder="John Smith"
                value={form.name}
                onChange={handleChange}
                required
                minLength={2}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__label">Email Address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                className="contact__input"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">Message</label>
              <textarea
                id="contact-message"
                name="message"
                className="contact__input contact__textarea"
                placeholder="Hi KUR.J! I'd love to talk about..."
                value={form.message}
                onChange={handleChange}
                required
                minLength={10}
                rows={5}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary contact__submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="contact__btn-spinner" /> Sending...
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`} role="alert">
          {toast.type === 'success' ? '✅' : '❌'} {toast.message}
        </div>
      )}
    </section>
  );
};

export default Contact;
