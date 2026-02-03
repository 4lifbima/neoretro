import React, { useState } from 'react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

interface ContactProps {
  isDark: boolean;
}

const Contact: React.FC<ContactProps> = ({ isDark }) => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formState);
    alert('Message transmitted to the mainframe!');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className={`py-20 border-t-4 border-neo-black ${isDark ? 'bg-neo-dark' : 'bg-neo-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className={`
            text-4xl md:text-6xl font-black uppercase mb-4
            ${isDark ? 'text-neo-white' : 'text-neo-black'}
          `}>
            Get In <span className="text-neo-yellow underline decoration-4 underline-offset-4">Touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div className={`
              p-8 border-4 border-neo-black
              ${isDark ? 'bg-neo-gray text-neo-white' : 'bg-neo-cyan text-neo-black'}
            `}>
              <h3 className="text-2xl font-black mb-6 uppercase">Contact Coordinates</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neo-white border-2 border-neo-black text-neo-black">
                    <Mail size={24} />
                  </div>
                  <span className="text-lg font-bold font-mono">hello@neoretro.dev</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neo-white border-2 border-neo-black text-neo-black">
                    <Phone size={24} />
                  </div>
                  <span className="text-lg font-bold font-mono">+1 (555) 000-8080</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neo-white border-2 border-neo-black text-neo-black">
                    <MapPin size={24} />
                  </div>
                  <span className="text-lg font-bold font-mono">Grid Sector 7G, NY</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <button key={social} className={`
                  flex-1 py-4 font-bold border-4 border-neo-black uppercase transition-transform hover:-translate-y-2
                  ${isDark 
                    ? 'bg-neo-black text-neo-cyan hover:bg-neo-cyan hover:text-neo-black shadow-hard-dark' 
                    : 'bg-white text-neo-black hover:bg-neo-magenta hover:text-white shadow-hard'
                  }
                `}>
                  {social}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className={`
            p-8 border-4 border-neo-black relative
            ${isDark ? 'bg-neo-black' : 'bg-white'}
          `}>
            {/* Terminal Header */}
            <div className={`
              absolute top-0 left-0 w-full h-10 border-b-4 border-neo-black flex items-center px-4 gap-2
              ${isDark ? 'bg-neo-gray' : 'bg-neo-cyan'}
            `}>
              <div className="w-4 h-4 rounded-full border-2 border-neo-black bg-red-500"></div>
              <div className="w-4 h-4 rounded-full border-2 border-neo-black bg-yellow-500"></div>
              <div className="w-4 h-4 rounded-full border-2 border-neo-black bg-green-500"></div>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <label className={`block text-lg font-bold mb-2 font-retro ${isDark ? 'text-neo-cyan' : 'text-neo-black'}`}>
                  USERNAME_INPUT
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className={`
                    w-full p-4 border-4 border-neo-black font-mono focus:outline-none
                    ${isDark 
                      ? 'bg-neo-gray text-white focus:bg-neo-gray/80 focus:border-neo-cyan' 
                      : 'bg-gray-50 text-black focus:bg-neo-yellow/20'
                    }
                  `}
                  placeholder="Enter your name..."
                />
              </div>

              <div>
                <label className={`block text-lg font-bold mb-2 font-retro ${isDark ? 'text-neo-cyan' : 'text-neo-black'}`}>
                  EMAIL_ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className={`
                    w-full p-4 border-4 border-neo-black font-mono focus:outline-none
                    ${isDark 
                      ? 'bg-neo-gray text-white focus:bg-neo-gray/80 focus:border-neo-cyan' 
                      : 'bg-gray-50 text-black focus:bg-neo-yellow/20'
                    }
                  `}
                  placeholder="name@domain.com"
                />
              </div>

              <div>
                <label className={`block text-lg font-bold mb-2 font-retro ${isDark ? 'text-neo-cyan' : 'text-neo-black'}`}>
                  MESSAGE_DATA
                </label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className={`
                    w-full p-4 border-4 border-neo-black font-mono focus:outline-none resize-none
                    ${isDark 
                      ? 'bg-neo-gray text-white focus:bg-neo-gray/80 focus:border-neo-cyan' 
                      : 'bg-gray-50 text-black focus:bg-neo-yellow/20'
                    }
                  `}
                  placeholder="Type your transmission here..."
                />
              </div>

              <button
                type="submit"
                className={`
                  w-full py-4 text-xl font-bold border-4 border-neo-black flex items-center justify-center gap-2 transition-all
                  hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none
                  ${isDark
                    ? 'bg-neo-cyan text-neo-black shadow-hard-magenta hover:shadow-none'
                    : 'bg-neo-black text-neo-white shadow-hard-cyan hover:shadow-none'
                  }
                `}
              >
                <Send size={20} />
                TRANSMIT
              </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;