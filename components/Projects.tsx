import React from 'react';
import { Project } from '../types';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectsProps {
  isDark: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Retro Arcade Shop",
    description: "An e-commerce platform for vintage game consoles built with React and Stripe.",
    image: "https://picsum.photos/seed/arcade/600/400",
    tags: ["React", "Tailwind", "Stripe"],
    link: "#"
  },
  {
    id: 2,
    title: "Cyberpunk Dashboard",
    description: "Real-time data visualization dashboard with a futuristic dark UI.",
    image: "https://picsum.photos/seed/cyber/600/400",
    tags: ["D3.js", "TypeScript", "Next.js"],
    link: "#"
  },
  {
    id: 3,
    title: "Neon Social",
    description: "Social media application focused on photo sharing with retro filters.",
    image: "https://picsum.photos/seed/neon/600/400",
    tags: ["Vue", "Firebase", "CSS3"],
    link: "#"
  },
];

const Projects: React.FC<ProjectsProps> = ({ isDark }) => {
  return (
    <section id="projects" className={`py-20 border-t-4 border-neo-black ${isDark ? 'bg-neo-dark' : 'bg-neo-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 text-center">
          <h2 className={`
            text-4xl md:text-6xl font-black uppercase mb-4
            ${isDark ? 'text-neo-white' : 'text-neo-black'}
          `}>
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-neo-cyan to-neo-magenta">Works</span>
          </h2>
          <div className={`h-2 w-24 mx-auto ${isDark ? 'bg-neo-cyan' : 'bg-neo-black'}`}></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project) => (
            <div 
              key={project.id}
              className={`
                group relative border-4 border-neo-black transition-all duration-300 transform hover:-translate-y-2
                ${isDark ? 'bg-neo-gray shadow-hard-dark hover:shadow-hard-magenta' : 'bg-white shadow-hard hover:shadow-hard-magenta'}
              `}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden border-b-4 border-neo-black group">
                <div className="absolute inset-0 bg-neo-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className={`text-2xl font-bold leading-tight ${isDark ? 'text-neo-white' : 'text-neo-black'}`}>
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <a href="#" className={`p-1 border-2 border-neo-black hover:bg-neo-cyan ${isDark ? 'bg-neo-dark text-white hover:text-black' : 'bg-white'}`}>
                      <Github size={18} />
                    </a>
                    <a href="#" className={`p-1 border-2 border-neo-black hover:bg-neo-magenta ${isDark ? 'bg-neo-dark text-white hover:text-black' : 'bg-white'}`}>
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                <p className={`mb-6 font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className={`
                        px-3 py-1 text-sm font-bold border-2 border-neo-black font-retro
                        ${isDark ? 'bg-neo-dark text-neo-cyan' : 'bg-neo-yellow text-neo-black'}
                      `}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;