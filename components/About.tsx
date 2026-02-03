import React from 'react';
import { Code, Database, Layout, Terminal } from 'lucide-react';
import { Skill } from '../types';

interface AboutProps {
  isDark: boolean;
}

const skills: Skill[] = [
  { name: 'Frontend Dev', level: 90 },
  { name: 'UI/UX Design', level: 85 },
  { name: 'Backend', level: 75 },
  { name: 'DevOps', level: 60 },
];

const About: React.FC<AboutProps> = ({ isDark }) => {
  return (
    <section id="about" className={`
      py-20 border-t-4 border-neo-black bg-dots
      ${isDark ? 'bg-neo-dark' : 'bg-neo-cyan/10'}
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text & Icons */}
          <div>
            <div className={`
              inline-block px-4 py-2 mb-6 border-4 border-neo-black font-black text-xl uppercase
              ${isDark ? 'bg-neo-white text-neo-black' : 'bg-neo-black text-neo-white'}
            `}>
              About Me
            </div>
            
            <h2 className={`
              text-4xl md:text-5xl font-black mb-6 leading-tight
              ${isDark ? 'text-neo-white' : 'text-neo-black'}
            `}>
              Bridging the gap between <br/>
              <span className="text-neo-magenta decoration-4 underline decoration-wavy underline-offset-4">Design</span> & <span className="text-neo-cyan decoration-4 underline decoration-wavy underline-offset-4">Function</span>
            </h2>

            <p className={`
              text-lg mb-8 font-medium leading-relaxed
              ${isDark ? 'text-gray-300' : 'text-gray-800'}
            `}>
              I'm a passionate developer who loves the raw, unfiltered aesthetic of the early web. 
              I specialize in building robust applications that don't just work well but leave a lasting visual impact. 
              My approach combines modern performance standards with nostalgic design principles.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Layout />, label: "Responsive" },
                { icon: <Code />, label: "Clean Code" },
                { icon: <Database />, label: "Scalable" },
                { icon: <Terminal />, label: "Performant" },
              ].map((item, idx) => (
                <div key={idx} className={`
                  flex items-center gap-3 p-4 border-2 border-neo-black
                  ${isDark ? 'bg-neo-gray text-neo-white' : 'bg-white text-neo-black'}
                `}>
                  <div className={`${isDark ? 'text-neo-cyan' : 'text-neo-magenta'}`}>
                    {item.icon}
                  </div>
                  <span className="font-bold font-retro text-lg">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Skill Bars */}
          <div className={`
            p-8 border-4 border-neo-black relative
            ${isDark ? 'bg-neo-black shadow-hard-dark' : 'bg-white shadow-hard'}
          `}>
            {/* Decorative geometrical elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-neo-yellow border-4 border-neo-black z-[-1]"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-neo-magenta border-4 border-neo-black z-[-1]"></div>

            <h3 className={`text-2xl font-black mb-8 font-retro ${isDark ? 'text-neo-cyan' : 'text-neo-black'}`}>
              // SYSTEM_STATS
            </h3>

            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2 font-bold font-mono">
                    <span className={isDark ? 'text-neo-white' : 'text-neo-black'}>{skill.name}</span>
                    <span className={isDark ? 'text-neo-magenta' : 'text-neo-black'}>{skill.level}%</span>
                  </div>
                  <div className={`w-full h-6 border-2 border-neo-black p-1 ${isDark ? 'bg-neo-gray' : 'bg-gray-100'}`}>
                    <div 
                      className={`h-full ${isDark ? 'bg-neo-cyan' : 'bg-neo-black'}`} 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;