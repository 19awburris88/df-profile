import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const socialLinks = [
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/daniel-farr-6331ba42',
    href: 'https://www.linkedin.com/in/daniel-farr-6331ba42/',
  },
  {
    label: 'Instagram',
    handle: '@danielaustin___',
    href: 'https://www.instagram.com/danielaustin___/',
  },
  {
    label: 'Emerging 100',
    handle: 'emerging100atl.org',
    href: 'https://emerging100atl.org/members/',
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: '', org: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [ref, inView] = useInView();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // TODO: Wire to Formspree — replace action URL in form element below
    // For now, simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('sent');
    setForm({ name: '', org: '', email: '', message: '' });
  };

  return (
    <section id="connect" className="section contact-section">
      <div ref={ref} className={`reveal${inView ? ' visible' : ''}`}>
        <div className="contact-header">
          <p className="eyebrow">Connect</p>
          <h2 className="section-heading">
            Let's build<br />something together.
          </h2>
          <p className="contact-sub">
            Whether you're looking to collaborate, invite Daniel to speak, explore
            board or advisory opportunities, or simply connect — reach out directly.
          </p>
        </div>

        <div className="contact-layout">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {status === 'sent' ? (
              <div className="form-success">
                <p>Message received. Daniel will be in touch soon.</p>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cf-name">Name</label>
                    <input
                      id="cf-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-org">Organization</label>
                    <input
                      id="cf-org"
                      name="org"
                      type="text"
                      value={form.org}
                      onChange={handleChange}
                      placeholder="Your organization"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cf-message">Message</label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                    placeholder="How can Daniel be of service?"
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </>
            )}
          </form>

          <div className="contact-links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span className="contact-link-label">{link.label}</span>
                <span className="contact-link-handle">{link.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
