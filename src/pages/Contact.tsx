import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WA_LINK, useReveal } from '../components';

const COURSES = [
  'HTML & CSS Fundamentals',
  'JavaScript Complete Course',
  'React.js Mastery',
  'Full Stack Web Development',
  'Python for Beginners',
  'Data Science with Python',
  'Machine Learning Bootcamp',
  'DSA with Java / C++',
  'Android App Development',
  'Not sure — need guidance',
];

const FAQS = [
  { q: 'Do you offer online classes?', a: 'Yes. All our courses run live online via Zoom with recorded replays, plus optional in-person sessions in Bangalore, Mumbai, and Delhi.' },
  { q: 'Are EMI options available?', a: 'Yes. We partner with leading NBFCs to offer 0% interest EMIs up to 12 months. Contact us on WhatsApp to check your eligibility in 2 minutes.' },
  { q: 'Is there a free trial?', a: 'Absolutely. Every new student gets a free 3-day demo class with a senior mentor — no credit card required. Experience a live session before you enroll.' },
  { q: 'How do I enroll?', a: 'Three ways: click the WhatsApp button on this page (fastest), call us at +91 99999 99999, or submit the form above and our admissions team will call you back within 2 hours.' },
];

export default function Contact() {
  useReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email';
    if (!/^[0-9+\s-]{10,15}$/.test(form.phone)) e.phone = 'Please enter a valid phone number';
    if (!form.course) e.course = 'Please select a course';
    if (form.message.trim().length < 5) e.message = 'Please write a short message';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setTimeout(() => {
      setForm({ name: '', email: '', phone: '', course: '', message: '' });
      setSubmitted(false);
    }, 6000);
  };

  const field = (name: keyof typeof form, value: string) => {
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  return (
    <>
      <section className="page-hero" style={{ paddingTop: 180, minHeight: 500 }}>
        <div className="container-x stagger">
          <span className="label">Get In Touch</span>
          <h1>GET IN TOUCH</h1>
          <p>We reply within 2 hours. Usually faster. WhatsApp is the quickest way to reach us.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">›</span><span>Contact</span>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 80 }}>
        <div className="container-x">
          <div className="contact-grid">
            <div className="reveal">
              <div className="contact-info-card">
                <span className="label">Contact Info</span>
                <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginTop: 12, marginBottom: 28 }}>Let's talk code.</h2>

                <div className="contact-item">
                  <div className="icon-box">📍</div>
                  <div>
                    <h4>Address</h4>
                    <span>4th Floor, Tech Park, HSR Layout,<br />Bangalore, Karnataka 560102, India</span>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="icon-box">📞</div>
                  <div>
                    <h4>Phone</h4>
                    <a href="tel:+919999999999">+91 99999 99999</a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="icon-box">📧</div>
                  <div>
                    <h4>Email</h4>
                    <a href="mailto:hello@codementor.academy">hello@codementor.academy</a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="icon-box">🕐</div>
                  <div>
                    <h4>Hours</h4>
                    <span>Monday – Saturday<br />9:00 AM – 7:00 PM IST</span>
                  </div>
                </div>

                <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-lg btn-full" style={{ marginTop: 12, fontSize: 16 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  💬 Chat on WhatsApp
                </a>

                <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
                  <h4 style={{ fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600 }}>Follow Us</h4>
                  <div className="socials" style={{ marginTop: 0 }}>
                    <a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
                    <a href="#" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2c-.3-1-1-1.8-2-2C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.5.6c-1 .2-1.8 1-2 2C0 8.3 0 12 0 12s0 3.7.5 5.8c.3 1 1 1.8 2 2 2 .6 9.5.6 9.5.6s7.5 0 9.5-.6c1-.2 1.8-1 2-2 .5-2.1.5-5.8.5-5.8s0-3.7-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a>
                    <a href="#" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal reveal-delay-1">
              <form onSubmit={submit} noValidate>
                <span className="label">Send a Message</span>
                <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginTop: 12, marginBottom: 28 }}>We'll call you back in 2 hours.</h2>

                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input id="name" type="text" value={form.name} onChange={(e) => field('name', e.target.value)} placeholder="Rohan Sharma" />
                  {errors.name && <div className="form-error">{errors.name}</div>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input id="email" type="email" value={form.email} onChange={(e) => field('email', e.target.value)} placeholder="you@email.com" />
                    {errors.email && <div className="form-error">{errors.email}</div>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input id="phone" type="tel" value={form.phone} onChange={(e) => field('phone', e.target.value)} placeholder="+91 99999 99999" />
                    {errors.phone && <div className="form-error">{errors.phone}</div>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="course">Course Interested In *</label>
                  <select id="course" value={form.course} onChange={(e) => field('course', e.target.value)}>
                    <option value="">Select a course...</option>
                    {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.course && <div className="form-error">{errors.course}</div>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message *</label>
                  <textarea id="message" value={form.message} onChange={(e) => field('message', e.target.value)} placeholder="Tell us a bit about your background and goals..." />
                  {errors.message && <div className="form-error">{errors.message}</div>}
                </div>

                <button type="submit" className="btn btn-primary btn-lg btn-full" style={{ marginTop: 8 }}>
                  Send Message →
                </button>

                {submitted && <div className="form-success">✓ Thanks! Your message has been received. We'll call you back within 2 hours.</div>}

                <div style={{ marginTop: 20, textAlign: 'center' }}>
                  <a href={WA_LINK} target="_blank" rel="noreferrer" style={{ color: 'var(--whatsapp)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
                    Or reach us instantly on WhatsApp ↗
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container-x">
          <div className="card reveal" style={{ padding: 0, overflow: 'hidden' }}>
            <iframe
              title="CodeMentor Academy Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7823671663!2d77.6362!3d12.9121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzQzLjYiTiA3N8KwMzgnMTAuMyJF!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="400"
              style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg)', display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 20 }}>
        <div className="container-x">
          <div className="section-head reveal">
            <span className="label">FAQ</span>
            <h2>Quick questions</h2>
            <p>Still unsure? Ping us on WhatsApp — we reply in minutes.</p>
          </div>
          <div className="faq reveal">
            {FAQS.map((f, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                <div className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="plus">+</span>
                </div>
                <div className="faq-a"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
