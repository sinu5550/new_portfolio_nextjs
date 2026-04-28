"use client";
import React, { useState } from "react";
import { Link } from "react-scroll";
import { RiMenu3Line, RiMenu4Fill } from "react-icons/ri";
import TextWave from "./TextWave";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "home" },
    { name: "About", path: "about" },
    { name: "Work", path: "exp" },
    { name: "Projects", path: "projects" },
  ];

  return (
    <>
      <div className={`fixed top-0 z-50 w-full flex items-center justify-between text-white px-6 md:px-12 lg:px-20 py-5 transition-all duration-300 bg-gradient-to-b from-black/80 via-black/40 to-transparent backdrop-blur-[2px]`}>
        {/* Logo */}
        <div className="z-50">
          <Link to="home" smooth={true} duration={800} className="text-xl md:text-2xl font-black uppercase tracking-tighter cursor-pointer text-white drop-shadow-md">
            <TextWave text="A.Siyan" />
          </Link>
        </div>
        
        {/* Nav Links */}
        <nav className="md:flex gap-8 hidden">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              offset={0}
              smooth={true}
              duration={800}
              className="text-xs font-bold uppercase tracking-widest cursor-pointer hover:text-white/70 transition-colors relative group drop-shadow-md"
            >
              <TextWave text={link.name} />
              <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <div
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl cursor-pointer z-50 drop-shadow-md"
        >
          {menuOpen ? <RiMenu4Fill /> : <RiMenu3Line />}
        </div>
      </div>

      {/* Mobile Sidebar */}
      <aside
        className={`${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden fixed inset-0 bg-black text-white flex flex-col justify-center items-center gap-8 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] z-40`}
      >
        {navLinks.map((link, i) => (
          <Link
            key={link.name}
            to={link.path}
            onClick={() => setMenuOpen(false)}
            offset={0}
            smooth={true}
            duration={800}
            className="text-4xl font-black uppercase tracking-tighter hover:text-primary transition-colors cursor-pointer"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <TextWave text={link.name} />
          </Link>
        ))}
      </aside>
    </>
  );
};

export default Navbar;
