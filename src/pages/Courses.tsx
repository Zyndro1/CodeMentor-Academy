import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WA_LINK, useReveal } from '../components';

type Course = {
  category: string;
  tag: string;
  tagClass: string;
  duration: string;
  name: string;
  desc: string;
  stack: string[];
  rating: string;
  students: string;
  old: string;
  new: string;
};

const COURSES: Course[] = [
  { category: 'web', tag: 'Beginner', tagClass: 'tag-green', duration: '2 Months', name: 'HTML & CSS Fundamentals', desc: 'Build your very first website. Learn layouts, responsive design, and modern CSS — no prior coding needed.', stack: ['HTML5', 'CSS3', 'Flexbox', 'Grid'], rating: '4.8', students: '3,210', old: '₹9,999', new: '₹4,999' },
  { category: 'web', tag: 'Beginner-Intermediate', tagClass: 'tag-blue', duration: '3 Months', name: 'JavaScript Complete Course', desc: 'From variables to async/await and ES6+. Master the language that powers every modern web application.', stack: ['JS', 'ES6+', 'DOM', 'Async'], rating: '4.9', students: '2,840', old: '₹14,999', new: '₹7,999' },
  { category: 'web', tag: 'Intermediate', tagClass: 'tag-cyan', duration: '3 Months', name: 'React.js Mastery', desc: 'Build production-grade SPAs with hooks, routing, state management, testing and real-world deployment.', stack: ['React', 'Hooks', 'Redux', 'Vite'], rating: '4.9', students: '2,150', old: '₹19,999', new: '₹12,999' },
  { category: 'web', tag: 'Advanced', tagClass: 'tag-purple', duration: '6 Months', name: 'Full Stack Web Development', desc: 'MERN stack end-to-end. Frontend, backend, databases, auth, deployment — graduate with 5 live projects.', stack: ['React', 'Node', 'MongoDB', 'Express'], rating: '4.9', students: '2,340', old: '₹39,999', new: '₹24,999' },
  { category: 'data', tag: 'Beginner', tagClass: 'tag-green', duration: '2 Months', name: 'Python for Beginners', desc: 'The smoothest Python course on the internet. From print() to OOP, file handling, and real mini-projects.', stack: ['Python', 'OOP', 'Pip', 'PyCharm'], rating: '4.8', students: '4,120', old: '₹9,999', new: '₹4,999' },
  { category: 'data', tag: 'Intermediate', tagClass: 'tag-blue', duration: '4 Months', name: 'Data Science with Python', desc: 'NumPy, Pandas, Matplotlib, exploratory data analysis, and statistics — taught by industry data scientists.', stack: ['NumPy', 'Pandas', 'Matplotlib', 'Stats'], rating: '4.8', students: '1,820', old: '₹34,999', new: '₹19,999' },
  { category: 'ai', tag: 'Advanced', tagClass: 'tag-purple', duration: '5 Months', name: 'Machine Learning Bootcamp', desc: 'Regression, classification, ensembles, neural nets, and deployment. Build 8 ML projects from scratch.', stack: ['Scikit-learn', 'TensorFlow', 'Keras'], rating: '4.9', students: '1,150', old: '₹44,999', new: '₹29,999' },
  { category: 'dsa', tag: 'Intermediate', tagClass: 'tag-orange', duration: '4 Months', name: 'DSA with Java / C++', desc: 'Crack the coding interview. 300+ problems, patterns, topic-wise masterclasses, and weekly contests.', stack: ['Java', 'C++', 'LeetCode', 'Contests'], rating: '4.9', students: '1,960', old: '₹24,999', new: '₹14,999' },
  { category: 'mobile', tag: 'Intermediate', tagClass: 'tag-cyan', duration: '4 Months', name: 'Android App Development', desc: 'Kotlin-first Android development. Build and publish 5 apps to the Google Play Store by course end.', stack: ['Kotlin', 'Jetpack', 'Firebase', 'Play Store'], rating: '4.7', students: '890', old: '₹24,999', new: '₹14,999' },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Development' },
  { id: 'data', label: 'Data Science' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'dsa', label: 'DSA & Algorithms' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'design', label: 'Design' },
];

export default function Courses() {
  const [active, setActive] = useState('all');
  useReveal();

  const visible = active === 'all' ? COURSES : COURSES.filter((c) => c.category === active);

  return (
    <>
      <section className="page-hero" style={{ paddingTop: 180 }}>
        <div className="container-x stagger">
          <span className="label">Course Catalogue</span>
          <h1>ALL COURSES</h1>
          <p>From complete beginner to job-ready professional. Pick a track, or let a mentor recommend one for you.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">›</span><span>Courses</span>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 80 }}>
        <div className="container-x">
          <div className="filter-bar reveal">
            {FILTERS.map((f) => (
              <button key={f.id} className={`filter-btn ${active === f.id ? 'active' : ''}`} onClick={() => setActive(f.id)}>
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visible.map((c, i) => (
              <div key={c.name} className={`course-card reveal reveal-delay-${(i % 3) + 1}`} style={{ transition: 'all 0.4s ease' }}>
                <div className="course-top">
                  <span className={`tag ${c.tagClass}`}>{c.tag}</span>
                  <span className="tag tag-cyan">{c.duration}</span>
                </div>
                <div className="course-body">
                  <h3>{c.name}</h3>
                  <p className="desc">{c.desc}</p>
                  <div className="tech-stack">
                    {c.stack.map((s) => <span key={s}>{s}</span>)}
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
                  <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary">Enroll Now</a>
                </div>
              </div>
            ))}
          </div>

          {visible.length === 0 && (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
              No courses in this category yet. Try another filter.
            </div>
          )}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container-x">
          <div className="cta-banner reveal" style={{ padding: '56px 40px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>Can't decide? Talk to a mentor for free.</h2>
            <p>Share your background and goals. We'll recommend the perfect track — no sales pitch, just honest guidance.</p>
            <div className="hero-cta" style={{ justifyContent: 'center' }}>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
