import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { NavItem } from '../types';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`
      sticky top-0 z-40 w-full border-b-4 border-neo-black
      ${isDark ? 'bg-neo-dark/95' : 'bg-neo-white/95'}
      backdrop-blur-sm transition-colors duration-300
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className={`
              font-retro text-3xl md:text-4xl font-bold tracking-tighter
              ${isDark ? 'text-neo-cyan' : 'text-neo-black'}
              hover:text-neo-magenta transition-colors
            `}>
              &lt;DEV_FOLIO /&gt;
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`
                  font-sans font-bold text-lg uppercase tracking-wide border-b-2 border-transparent hover:border-neo-black
                  ${isDark ? 'text-neo-white hover:text-neo-cyan hover:border-neo-cyan' : 'text-neo-black hover:text-neo-magenta'}
                  transition-all duration-200
                `}
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-4">
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`
                p-2 border-4 border-neo-black
                ${isDark ? 'bg-neo-gray text-neo-white' : 'bg-neo-cyan text-neo-black'}
              `}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className={`
          md:hidden border-b-4 border-neo-black absolute w-full
          ${isDark ? 'bg-neo-dark' : 'bg-neo-white'}
        `}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  block w-full text-center px-3 py-4 text-xl font-bold uppercase border-b-2 border-dashed
                  ${isDark 
                    ? 'text-neo-white border-neo-gray hover:bg-neo-gray hover:text-neo-cyan' 
                    : 'text-neo-black border-gray-300 hover:bg-neo-yellow'
                  }
                `}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;