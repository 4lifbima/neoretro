import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Initialize state based on system preference or localStorage could go here
  const [isDark, setIsDark] = useState(false);

  // Toggle Theme Function
  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  // Apply 'dark' class to html element for Tailwind Dark Mode
  useEffect(() => {
    const htmlElement = document.documentElement;
    if (isDark) {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className={`
      min-h-screen transition-colors duration-300 font-sans
      ${isDark ? 'bg-neo-dark text-neo-white' : 'bg-neo-white text-neo-black'}
    `}>
      {/* CRT Scanline Overlay */}
      <div className="scanlines"></div>

      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      
      <main>
        <Hero isDark={isDark} />
        <Projects isDark={isDark} />
        <About isDark={isDark} />
        <Contact isDark={isDark} />
      </main>

      <Footer isDark={isDark} />
    </div>
  );
};

export default App;