import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Nav, Footer, WhatsAppFloat } from './components';
import Home from './pages/Home';
import Courses from './pages/Courses';
import About from './pages/About';
import Mentors from './pages/Mentors';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </BrowserRouter>
  );
}
