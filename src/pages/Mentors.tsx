import { Link } from 'react-router-dom';
import { WA_MENTOR, useReveal } from '../components';

type Mentor = {
  initials: string;
  name: string;
  role: string;
  tags: string[];
  bio: string;
  exp: string;
};

const MENTORS: Mentor[] = [
  { initials: 'AR', name: 'Aditya Rao', role: 'Senior Software Engineer @ Google', tags: ['Python', 'ML', 'System Design'], bio: '8 years at Google building large-scale ML infrastructure. Loves turning complex math into simple code.', exp: '8+ Years' },
  { initials: 'SK', name: 'Sneha Kapoor', role: 'Full Stack Lead @ Flipkart', tags: ['React', 'Node', 'MERN'], bio: 'Previously built e-commerce platforms serving 10M+ users. Patient teacher, firm on fundamentals.', exp: '7+ Years' },
  { initials: 'RM', name: 'Rahul Mehta', role: 'Data Scientist @ Amazon', tags: ['Data Science', 'Python', 'SQL'], bio: 'PhD in ML. Teaches intuition first, formulas second. Former IIT Bombay teaching assistant.', exp: '9+ Years' },
  { initials: 'PT', name: 'Priya Tiwari', role: 'Android Engineer @ Paytm', tags: ['Kotlin', 'Android', 'Mobile'], bio: 'Shipped apps used by 50M+ Indians. Believes mobile is the most accessible way to build for India.', exp: '6+ Years' },
  { initials: 'VN', name: 'Vikram Nair', role: 'Tech Lead @ TCS', tags: ['Java', 'DSA', 'Backend'], bio: 'Interviewed 400+ candidates. Teaches DSA with a "think first, code second" philosophy.', exp: '11+ Years' },
  { initials: 'IS', name: 'Isha Sharma', role: 'Frontend Architect @ Swiggy', tags: ['JavaScript', 'React', 'CSS'], bio: 'Speaker at React India. Loves teaching CSS — "the most underrated skill in web development."', exp: '6+ Years' },
  { initials: 'MP', name: 'Manish Patel', role: 'Senior Engineer @ Microsoft', tags: ['C++', 'DSA', 'Cloud'], bio: 'Competitive programming finalist turned mentor. Runs our weekly coding contest sessions.', exp: '10+ Years' },
  { initials: 'AK', name: 'Anjali Kulkarni', role: 'ML Engineer @ Zerodha', tags: ['ML', 'Python', 'TensorFlow'], bio: 'Builds trading ML models during the day. Teaches our Machine Learning bootcamp on weekends.', exp: '5+ Years' },
  { initials: 'DR', name: 'Deepak R.', role: 'CTO @ YC Startup', tags: ['Full Stack', 'System Design', 'AWS'], bio: 'Built and sold a SaaS startup. Teaches the "business of software" alongside the code.', exp: '12+ Years' },
];

export default function Mentors() {
  useReveal();

  return (
    <>
      <section className="page-hero" style={{ paddingTop: 180 }}>
        <div className="container-x stagger">
          <span className="label">Faculty</span>
          <h1>LEARN FROM THE BEST</h1>
          <p>Industry professionals. Real experience. Real guidance. Every mentor at CodeMentor still writes production code every week.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">›</span><span>Mentors</span>
          </div>
        </div>
      </section>

      <section>
        <div className="container-x">
          <div className="grid-3">
            {MENTORS.map((m, i) => (
              <div key={m.name} className={`card mentor-card reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="avatar avatar-lg">{m.initials}</div>
                <h3>{m.name}</h3>
                <div className="designation">{m.role}</div>
                <div className="tags">
                  {m.tags.map((t) => <span key={t} className="tag tag-blue">{t}</span>)}
                </div>
                <p className="bio">{m.bio}</p>
                <div className="mentor-foot">
                  <span className="exp">{m.exp} Experience</span>
                  <a href="#" className="linkedin-icon" aria-label="LinkedIn" style={{ textDecoration: 'none' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container-x">
          <div className="cta-banner reveal">
            <span className="label" style={{ position: 'relative' }}>Join Our Team</span>
            <h2 style={{ position: 'relative', marginTop: 16 }}>Are you an industry expert?</h2>
            <p style={{ position: 'relative', maxWidth: 640, margin: '0 auto 36px' }}>We're always looking for senior engineers, data scientists, and product builders who love teaching. Mentor part-time, earn competitive rates, and shape the next generation of Indian coders.</p>
            <div className="hero-cta" style={{ position: 'relative', justifyContent: 'center' }}>
              <Link to="/contact" className="btn btn-primary btn-lg">Apply to Mentor</Link>
              <a href={WA_MENTOR} target="_blank" rel="noreferrer" className="btn btn-outline btn-lg">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
