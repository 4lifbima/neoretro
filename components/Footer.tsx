import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`
      py-12 border-t-4 border-neo-black relative
      ${isDark ? 'bg-neo-black text-neo-white' : 'bg-neo-yellow text-neo-black'}
    `}>
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[repeating-linear-gradient(45deg,#000,#000_1px,transparent_1px,transparent_10px)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-black font-retro mb-2">&lt;DEV_FOLIO /&gt;</h2>
            <p className="font-mono text-sm opacity-80">
              © {new Date().getFullYear()} NeoRetro Systems. All rights reserved.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className={`
              p-4 border-4 border-neo-black transition-transform hover:-translate-y-2
              ${isDark 
                ? 'bg-neo-cyan text-neo-black shadow-hard-dark-sm' 
                : 'bg-neo-white text-neo-black shadow-hard-sm'
              }
            `}
            aria-label="Back to top"
          >
            <ArrowUp size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;