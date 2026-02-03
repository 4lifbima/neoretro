import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className={`
        relative p-2 border-4 border-neo-black transition-all duration-200
        hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[0px] active:translate-y-[0px]
        ${isDark 
          ? 'bg-neo-black text-neo-cyan shadow-hard-dark hover:shadow-hard-dark' 
          : 'bg-neo-white text-neo-black shadow-hard hover:shadow-hard'
        }
      `}
      aria-label="Toggle Dark Mode"
    >
      {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
    </button>
  );
};

export default ThemeToggle;