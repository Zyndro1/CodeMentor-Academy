import { Link } from 'react-router-dom';
import { useReveal, useCountUp } from '../components';

export default function About() {
  useReveal();
  useCountUp();

  const timeline = [
    { year: "'20", title: 'Founded', desc: 'Started in a Bangalore co-working space with 12 students.' },
    { year: "'21", title: 'First Batch', desc: 'Launched Full Stack & Python tracks. 100% first-batch placement.' },
    { year: "'22", title: '1,000 Students', desc: 'Expanded to 6 cities. Mentors team grew to 15+ industry experts.' },
    { year: "'24", title: '5,000 Students', desc: '200+ hiring partners. Launched AI & ML bootcamp.' },
    { year: "'26", title: 'Today', desc: 'India\'s rising premium coding academy. Online + offline batches.' },
  ];

  const values = [
    { icon: '🎯', title: 'Excellence', desc: 'We never ship a mediocre course. Every module is mentor-reviewed and industry-tested.' },
    { icon: '🤝', title: 'Community', desc: 'Your batch is your family. Study groups, peer reviews, alumni network for life.' },
    { icon: '💡', title: 'Innovation', desc: 'Curriculum updated every quarter. New tech, new projects, always ahead of the curve.' },
    { icon: '🛡️', title: 'Integrity', desc: 'No fake placements. No inflated numbers. Honest reviews, honest outcomes, honest pricing.' },
  ];

  return (
    <>
      <section className="page-hero" style={{ paddingTop: 180 }}>
        <div className="container-x stagger">
          <span className="label">Our Story</span>
          <h1>ABOUT CODEMENTOR</h1>
          <p>Our mission, our story, our promise to every student who walks through our door.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">›</span><span>About</span>
          </div>
        </div>
      </section>

      <section>
        <div className="container-x">
          <div className="story">
            <div className="reveal">
              <span className="label">Our Philosophy</span>
              <h2 style={{ marginTop: 16 }}>We Believe <span className="accent">Anyone Can Code.</span></h2>
              <div style={{ marginTop: 32, padding: 24, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16 }}>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent)', fontSize: 14, margin: 0 }}>{'// our_mission.ts'}</p>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, margin: '12px 0 0', color: 'var(--text-primary)', lineHeight: 1.8 }}>
                  <span style={{ color: 'var(--accent-cyan)' }}>const</span> <span style={{ color: '#fbbf24' }}>mission</span> = {'{'}<br />
                  &nbsp;&nbsp;students: <span style={{ color: 'var(--success)' }}>"5,000+ and counting"</span>,<br />
                  &nbsp;&nbsp;goal: <span style={{ color: 'var(--success)' }}>"1 million job-ready coders by 2030"</span>,<br />
                  &nbsp;&nbsp;promise: <span style={{ color: 'var(--success)' }}>"Real mentors, not just videos"</span><br />
                  {'}'};
                </p>
              </div>
            </div>
            <div className="reveal reveal-delay-1">
              <p>CodeMentor Academy was born in 2020, in a small Bangalore co-working space, with a simple frustration: most coding courses were either too expensive, too shallow, or taught by people who had never shipped real software.</p>
              <p>Our founders — a senior engineer from Google and a product lead from a YC-backed startup — decided to build something different. A place where curriculum is written by people still coding every day. Where every student gets a real mentor, not a pre-recorded video. Where "placement support" actually means something.</p>
              <p>Today, we're a team of 25+ industry mentors across Bangalore, Mumbai, and Delhi — training the next generation of Indian engineers. We've placed students at TCS, Infosys, Wipro, Accenture, Flipkart, and dozens of fast-growing startups. But our mission hasn't changed: quality coding education, accessible to everyone.</p>
            </div>
          </div>

          <div className="timeline reveal" style={{ marginTop: 96 }}>
            {timeline.map((t, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot">{t.year}</div>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container-x">
          <div className="grid-2">
            <div className="card reveal">
              <div className="icon-box">🚀</div>
              <h3>Our Mission</h3>
              <p style={{ fontSize: 16, marginTop: 12 }}>Democratize quality coding education across India. Make the skills that build tomorrow's technology accessible to every student — regardless of background, college, or starting salary.</p>
            </div>
            <div className="card reveal reveal-delay-1">
              <div className="icon-box">🌐</div>
              <h3>Our Vision</h3>
              <p style={{ fontSize: 16, marginTop: 12 }}>1 million job-ready coders from India by 2030. We believe the next decade of global software will be written by Indian engineers — and we want CodeMentor graduates at the front of that wave.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-x">
          <div className="section-head reveal">
            <span className="label">By The Numbers</span>
            <h2>A quick snapshot</h2>
          </div>
          <div className="grid-6">
            {[
              { num: 5000, suffix: '+', label: 'Students' },
              { num: 20, suffix: '+', label: 'Courses' },
              { num: 25, suffix: '+', label: 'Mentors' },
              { num: 12, suffix: '+', label: 'Cities' },
              { num: 200, suffix: '+', label: 'Companies' },
              { num: 6, suffix: '', label: 'Years' },
            ].map((s, i) => (
              <div key={i} className={`card reveal reveal-delay-${(i % 4) + 1}`} style={{ textAlign: 'center', padding: 24 }}>
                <div className="big-num" data-count={s.num} data-suffix={s.suffix} style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}>0</div>
                <div className="num-label" style={{ marginTop: 8 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container-x">
          <div className="section-head reveal">
            <span className="label">Our Values</span>
            <h2>What we stand for</h2>
            <p>Four principles that guide every course, every mentor, and every decision at CodeMentor.</p>
          </div>
          <div className="grid-4">
            {values.map((v, i) => (
              <div key={i} className={`card value-card reveal reveal-delay-${(i % 4) + 1}`}>
                <span className="big-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
