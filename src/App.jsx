
import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

function App() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      '/': 'Home | ReactFlow',
      '/about': 'About | ReactFlow',
      '/contact': 'Contact | ReactFlow'
    };

    document.title = titles[location.pathname] || 'ReactFlow';
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}

export default App;


