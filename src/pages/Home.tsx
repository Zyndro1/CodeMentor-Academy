import { Link } from 'react-router-dom';
import { CodeSymbols, WA_LINK, useReveal, useCountUp } from '../components';

export default function Home() {
  useReveal();
  useCountUp();

  const features = [
    { icon: '🎯', title: 'Structured Curriculum', desc: 'Industry-aligned syllabi designed by senior engineers. Step-by-step, no gaps.' },
    { icon: '👨‍💻', title: 'Expert Mentors', desc: 'Learn from engineers at Google, Amazon, TCS and top Indian startups. Real experience.' },
    { icon: '💼', title: 'Placement Support', desc: 'Resume reviews, mock interviews, and direct referrals to 200+ hiring partners.' },
    { icon: '🌐', title: 'Live Projects', desc: 'Build 15+ real projects, deploy to production. Graduate with a portfolio, not just a certificate.' },
  ];

  const courses = [
    { tag: 'Beginner Friendly', tagClass: 'tag-green', name: 'Full Stack Web Development', duration: '6 Months', rating: '4.9', students: '2,340', old: '₹39,999', new: '₹24,999' },
    { tag: 'Most Popular', tagClass: 'tag-blue', name: 'Data Science with Python', duration: '4 Months', rating: '4.8', students: '1,820', old: '₹34,999', new: '₹19,999' },
    { tag: 'Advanced', tagClass: 'tag-purple', name: 'Machine Learning Bootcamp', duration: '5 Months', rating: '4.9', students: '1,150', old: '₹44,999', new: '₹29,999' },
  ];

  const testimonials = [
    { initials: 'RS', name: 'Rohan Sharma', course: 'Full Stack Web Dev', outcome: 'Placed at TCS · ₹7.2 LPA', quote: 'I went from zero coding to a full-time dev job in 7 months. The mentors pushed me just enough. CodeMentor changed my life.' },
    { initials: 'PK', name: 'Priya Kapoor', course: 'Data Science', outcome: 'Got promoted · 60% salary hike', quote: 'I was a BPO employee. The structured Python + DS track and live projects gave me the confidence to switch careers. Worth every rupee.' },
    { initials: 'AM', name: 'Arjun Mehta', course: 'DSA & Algorithms', outcome: 'Intern at Amazon', quote: 'The DSA batch was tough but rewarding. Mentor feedback after every mock interview made me interview-ready. Landed my dream internship.' },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero" style={{ paddingTop: 140 }}>
        <CodeSymbols />
        <div className="container-x">
          <div className="stagger" style={{ maxWidth: 900 }}>
            <span className="badge-pill"><span className="dot" />⚡ India's Rising Coding Academy</span>
            <h1>
              LEARN TO CODE.<br />
              <span className="slash">/</span>BUILD THE <span className="accent">FUTURE.</span>
            </h1>
            <p className="hero-sub">
              Join 5,000+ students mastering web dev, data science, and more — with real mentors, structured curriculum, and live projects.
            </p>
            <div className="hero-cta">
              <Link to="/courses" className="btn btn-primary btn-lg">Explore Courses →</Link>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-outline btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                Watch Demo
              </a>
            </div>
            <div className="hero-stats">
              <div><div className="stat-num">5,000+</div><div className="stat-label">Students Trained</div></div>
              <div><div className="stat-num">20+</div><div className="stat-label">Expert-Led Courses</div></div>
              <div><div className="stat-num">95%</div><div className="stat-label">Completion Rate</div></div>
              <div><div className="stat-num">200+</div><div className="stat-label">Hiring Partners</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {['Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'Machine Learning', 'DSA', 'HTML & CSS', 'Git', 'MongoDB', 'TypeScript', 'AWS'].concat(['Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'Machine Learning', 'DSA', 'HTML & CSS', 'Git', 'MongoDB', 'TypeScript', 'AWS']).map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* WHY */}
      <section>
        <div className="container-x">
          <div className="section-head reveal">
            <span className="label">Why CodeMentor</span>
            <h2>Not just videos. A real <span style={{ color: 'var(--accent)' }}>coding journey.</span></h2>
            <p>Four pillars that separate a CodeMentor graduate from every other certificate holder.</p>
          </div>
          <div className="grid-4">
            {features.map((f, i) => (
              <div key={i} className={`card reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="icon-box">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container-x">
          <div className="section-head reveal">
            <span className="label">Start Your Journey</span>
            <h2>Most-loved courses</h2>
            <p>Hand-picked by our mentors and students. From absolute beginner to job-ready.</p>
          </div>
          <div className="grid-3">
            {courses.map((c, i) => (
              <div key={i} className={`course-card reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="course-top">
                  <span className={`tag ${c.tagClass}`}>{c.tag}</span>
                  <span className="tag tag-cyan">{c.duration}</span>
                </div>
                <div className="course-body">
                  <h3>{c.name}</h3>
                  <p className="desc">Master the fundamentals through advanced concepts with live projects, mentor reviews, and a portfolio that gets you hired.</p>
                  <div className="tech-stack">
                    <span>HTML</span><span>CSS</span><span>JS</span><span>React</span><span>Node</span>
                  </div>
                </div>
                <div className="course-meta">
                  <span className="rating">★ {c.rating}<span>({c.students})</span></span>
                </div>
                <div className="course-footer">
                  <div>
                    <span className="price-old">{c.old}</span>
                    <span className="price-new">{c.new}</span>
                  </div>
                  <Link to="/courses" className="btn btn-primary">View Course →</Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }} className="reveal">
            <Link to="/courses" className="btn btn-outline btn-lg">View All Courses →</Link>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="numbers">
        <div className="container-x">
          <div className="section-head reveal">
            <span className="label">Student Success</span>
            <h2>Numbers that speak</h2>
          </div>
          <div className="grid-4">
            <div className="reveal"><div className="big-num" data-count="5000" data-suffix="+">0</div><div className="num-label">Students Trained</div></div>
            <div className="reveal reveal-delay-1"><div className="big-num" data-count="200" data-suffix="+">0</div><div className="num-label">Companies Hiring</div></div>
            <div className="reveal reveal-delay-2"><div className="big-num" data-count="95" data-suffix="%">0</div><div className="num-label">Job Placement Rate</div></div>
            <div className="reveal reveal-delay-3"><div className="big-num" data-count="4" data-suffix=".9★">0</div><div className="num-label">Average Student Rating</div></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section>
        <div className="container-x">
          <div className="section-head reveal">
            <span className="label">Testimonials</span>
            <h2>Real students. Real outcomes.</h2>
            <p>From career switches to first jobs — these are the stories that drive us.</p>
          </div>
          <div className="grid-3">
            {testimonials.map((t, i) => (
              <div key={i} className={`card testimonial-card reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="rating" style={{ fontSize: 18 }}>★ ★ ★ ★ ★</div>
                <p className="quote">"{t.quote}"</p>
                <div className="person">
                  <div className="avatar">{t.initials}</div>
                  <div>
                    <div className="name">{t.name}</div>
                    <div className="course">{t.course}</div>
                    <div className="outcome">{t.outcome}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingTop: 0 }}>
        <div className="container-x">
          <div className="cta-banner reveal">
            <h2>READY TO START CODING?</h2>
            <p>Your first line of code is one click away. Join India's fastest-growing coding academy today.</p>
            <div className="hero-cta">
              <Link to="/courses" className="btn btn-primary btn-lg">Enroll Now</Link>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Chat With Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
