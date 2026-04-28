import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-white/20 pt-20 pb-10 px-6 md:px-12 lg:px-20 text-white relative overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20 relative z-10">
        <div className="w-full">
          <h2 className="text-[3.5rem] md:text-[8rem] lg:text-[12rem] leading-[0.9] font-black uppercase tracking-tighter hover:text-primary transition-colors duration-500 cursor-default">
            Let's <br/> Talk.
          </h2>
        </div>
        
        <div className="flex flex-col items-start md:items-end gap-6 md:gap-8 pb-4 w-full">
          <p className="font-serif text-lg md:text-2xl text-gray-400 max-w-md text-left md:text-right leading-relaxed">
            Always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          <a 
            href="mailto:intisarahmedsiyan@gmail.com" 
            className="text-xl md:text-4xl font-bold border-b-2 border-primary hover:text-primary transition-colors pb-2 break-all md:break-normal"
          >
            intisarahmedsiyan@gmail.com
          </a>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/20 relative z-10">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-400">
          &copy; {currentYear} Intisar Ahmed. All rights reserved.
        </p>

        <div className="flex gap-6">
          <a
            href="https://github.com/sinu5550"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/siyan5550"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:intisarahmedsiyan@gmail.com"
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
      
      {/* Background massive text overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black uppercase text-white/5 whitespace-nowrap pointer-events-none select-none z-0">
        SIYAN
      </div>
    </footer>
  );
};

export default Footer;
