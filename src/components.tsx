import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

const WA_LINK = 'https://wa.me/919999999999?text=Hi%2C%20I%20want%20to%20know%20more%20about%20CodeMentor%20Academy';
const WA_MENTOR = 'https://wa.me/919999999999?text=Hi%2C%20I%20want%20to%20apply%20as%20a%20mentor%20at%20CodeMentor%20Academy';

export { WA_LINK, WA_MENTOR };

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/courses', label: 'Courses' },
    { to: '/about', label: 'About' },
    { to: '/mentors', label: 'Mentors' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-x nav-inner">
          <Link to="/" className="logo">
            <span className="bracket">{'<>'}</span>CodeMentor<span className="bracket">{'</>'}</span>
          </Link>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary nav-cta-desktop">
            Enroll Now
          </a>
          <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
        ))}
        <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg" style={{ marginTop: 20 }}>
          Enroll Now
        </a>
      </div>
    </>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={WA_LINK} target="_blank" rel="noreferrer" className="wa-float" aria-label="Chat on WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span className="wa-tooltip">Chat with us on WhatsApp</span>
    </a>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="container-x">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <Link to="/" className="logo" style={{ fontSize: 22 }}>
              <span className="bracket">{'<>'}</span>CodeMentor<span className="bracket">{'</>'}</span>
            </Link>
            <div className="tagline">From Zero to Job-Ready. Learn Code. Change Your Life.</div>
            <p>Premium coding education in India. Expert mentors, structured curriculum, and real placement support — online and offline.</p>
            <div className="socials">
              <a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
              <a href="#" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2c-.3-1-1-1.8-2-2C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.5.6c-1 .2-1.8 1-2 2C0 8.3 0 12 0 12s0 3.7.5 5.8c.3 1 1 1.8 2 2 2 .6 9.5.6 9.5.6s7.5 0 9.5-.6c1-.2 1.8-1 2-2 .5-2.1.5-5.8.5-5.8s0-3.7-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a>
              <a href="#" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg></a>
              <a href={WA_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/courses">All Courses</Link>
            <Link to="/about">About Us</Link>
            <Link to="/mentors">Our Mentors</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Top Courses</h4>
            <Link to="/courses">Full Stack Web Dev</Link>
            <Link to="/courses">Data Science with Python</Link>
            <Link to="/courses">React.js Mastery</Link>
            <Link to="/courses">Machine Learning</Link>
            <Link to="/courses">DSA & Algorithms</Link>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <p>📍 4th Floor, Tech Park, HSR Layout, Bangalore, Karnataka 560102, India</p>
            <a href="tel:+919999999999">📞 +91 99999 99999</a>
            <a href="mailto:hello@codementor.academy">📧 hello@codementor.academy</a>
            <p>🕐 Mon – Sat · 9 AM – 7 PM IST</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CodeMentor Academy. All rights reserved.</span>
          <span>Made with ❤️ in India</span>
        </div>
      </div>
    </footer>
  );
}

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function useCountUp() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-count]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = parseInt(el.dataset.count || '0', 10);
          const suffix = el.dataset.suffix || '';
          const duration = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.floor(target * eased).toLocaleString('en-IN') + suffix;
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = target.toLocaleString('en-IN') + suffix;
          };
          requestAnimationFrame(tick);
          io.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function CodeSymbols() {
  const symbols = ['{}', '<>', '//', '=>', '( )', '[]', '</>', '&&', '||', '...'];
  return (
    <div className="code-symbols" aria-hidden="true">
      {symbols.map((s, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 11 + 5) % 95}%`,
            animationDelay: `${i * 1.7}s`,
            animationDuration: `${14 + (i % 5) * 2}s`,
            fontSize: `${18 + (i % 4) * 6}px`,
          }}
        >
          {s}
        </span>
      ))}
    </div>
  );
}
