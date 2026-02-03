import React from 'react';
import { ArrowDown } from 'lucide-react';
import herro from '/herro.png';

interface HeroProps {
  isDark: boolean;
}

const Hero: React.FC<HeroProps> = ({ isDark }) => {
  return (
    <section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden py-12 md:py-0">
      
      {/* Background Shapes */}
      <div className={`absolute top-20 right-0 w-64 h-64 border-4 border-neo-black rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse ${isDark ? 'bg-neo-cyan/20' : 'bg-neo-cyan'}`}></div>
      <div className={`absolute bottom-20 left-0 w-72 h-72 border-4 border-neo-black rotate-45 mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-700 ${isDark ? 'bg-neo-magenta/20' : 'bg-neo-magenta'}`}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <div className={`
              inline-block px-4 py-2 mb-4 border-2 border-neo-black font-retro text-lg transform -rotate-2
              ${isDark ? 'bg-neo-magenta text-neo-white shadow-hard-dark-sm' : 'bg-neo-yellow text-neo-black shadow-hard-sm'}
            `}>
              FULL STACK DEVELOPER
            </div>
            
            <h1 className={`
              text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight
              ${isDark ? 'text-neo-white' : 'text-neo-black'}
            `}>
              HELLO, I'M <br/>
              <span className={`
                relative inline-block px-2 transform skew-x-[-10deg]
                ${isDark ? 'bg-neo-cyan text-neo-black' : 'bg-neo-black text-neo-cyan'}
              `}>
                ALIFBIMA
              </span>
            </h1>

            <p className={`
              text-xl md:text-2xl font-medium mb-8 font-retro tracking-wide
              ${isDark ? 'text-gray-300' : 'text-gray-700'}
            `}>
              Building the digital future with <span className="text-neo-magenta">pixels</span> & <span className="text-neo-cyan">code</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#projects" className={`
                px-8 py-4 text-xl font-bold border-4 border-neo-black transition-all duration-200
                ${isDark 
                  ? 'bg-transparent text-neo-cyan shadow-hard-dark hover:bg-neo-cyan hover:text-neo-black hover:translate-x-[-4px] hover:translate-y-[-4px]' 
                  : 'bg-neo-white text-neo-black shadow-hard hover:bg-neo-yellow hover:translate-x-[-4px] hover:translate-y-[-4px]'
                }
              `}>
                VIEW PROJECTS
              </a>
              
              <a href="#contact" className={`
                px-8 py-4 text-xl font-bold border-4 border-neo-black transition-all duration-200
                ${isDark
                  ? 'bg-neo-gray text-neo-white hover:bg-neo-magenta hover:shadow-hard-magenta hover:translate-x-[-4px] hover:translate-y-[-4px]'
                  : 'bg-neo-cyan text-neo-black hover:bg-neo-magenta hover:text-white hover:shadow-hard hover:translate-x-[-4px] hover:translate-y-[-4px]'
                }
              `}>
                CONTACT ME
              </a>
            </div>
          </div>

          {/* Image Content */}
          <div className="w-full md:w-1/2 flex justify-center relative">
            <div className={`
              relative w-64 h-64 md:w-96 md:h-96 border-4 border-neo-black overflow-hidden
              ${isDark ? 'shadow-hard-dark' : 'shadow-hard'}
            `}>
              {/* Scanline overlay for image */}
              <div className="absolute inset-0 z-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
              
              {/* Image */}
              <img 
                src={herro} 
                alt="Profile" 
                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
              />
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-neo-cyan z-30"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-neo-magenta z-30"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className={`w-8 h-8 ${isDark ? 'text-neo-cyan' : 'text-neo-black'}`} />
      </div>
    </section>
  );
};

export default Hero;