"use client";
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { FaLinkedinIn, FaFacebookF, FaDownload } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import Image from "next/image";
import profile from "@/public/images/profile.png";
import Magnetic from "../components/Magnetic";
import TextWave from "../components/TextWave";
import ParticlesComponent from "../components/Particles";

const Banner = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  const socialLink = [
    {
      icon: <FaLinkedinIn size={20} />,
      link: "https://www.linkedin.com/in/siyan5550/",
      name: "LinkedIn",
    },
    {
      icon: <FaFacebookF size={20} />,
      link: "https://www.facebook.com/intisarahmed.siyan.1",
      name: "Facebook",
    },
    {
      icon: <IoLogoGithub size={20} />,
      link: "https://github.com/sinu5550",
      name: "GitHub",
    },
  ];

  const services = [
    "Full-Stack Web Apps",
    "Microservices & APIs",
    "UI/UX Implementation",
    "System Architecture",
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clean Slide-up Fade-in
      gsap.from(".reveal-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.3,
      });

      // Subtle Float only
      gsap.to(".hero-image", {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="home"
      ref={containerRef}
      className="min-h-screen flex items-center relative overflow-hidden bg-primary text-white"
    >
      <ParticlesComponent id="banner-particles" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 pointer-events-none" />

      {/* Main Content Grid */}
      <div className="w-full px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 pt-32 lg:pt-0">
        
        {/* Left: Giant Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center hero-parallax">
          <div className="overflow-hidden mb-2">
            <h1 className="reveal-text text-[4.5rem] md:text-[8rem] lg:text-[10rem] leading-[0.8] font-black tracking-tighter uppercase drop-shadow-2xl">
              <TextWave text="Hello." />
            </h1>
          </div>
          <div className="overflow-hidden mb-6">
            <h2 className="reveal-text text-3xl md:text-5xl font-bold tracking-tight">
              I'm <span className="text-black">Intisar Ahmed Siyan</span>
            </h2>
          </div>
          <div className="overflow-hidden max-w-xl mb-10">
            <p className="reveal-text font-serif text-lg md:text-2xl text-white/90 leading-relaxed">
              A Full-Stack Software Engineer focused on building scalable, performance-driven applications and crafting premium digital experiences.
            </p>
          </div>
          
          <div className="reveal-text flex flex-wrap gap-6 items-center">
            <Magnetic>
              <a
                href="#projects"
                className="bg-black text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 shadow-xl"
              >
                Selected Work
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://drive.google.com/file/d/17hFQsAcJhq1HIJb-gOebFG49ob5ZYxQt/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-500 flex items-center gap-2"
              >
                <FaDownload /> Resume
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right: Interactive List */}
        <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end lg:h-full lg:py-20 gap-12">
          <div className="w-full max-w-md">
            <h3 className="reveal-text text-sm font-bold uppercase tracking-[0.3em] text-black mb-6 lg:text-right">
              Core Expertise
            </h3>
            <ul className="flex flex-col gap-0 border-t border-white/20">
              {services.map((service, index) => (
                <li 
                  key={index} 
                  className="reveal-text border-b border-white/20 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <div className="relative z-10 flex items-center justify-between py-6 px-4 cursor-pointer">
                    <span className="text-xl md:text-3xl font-bold tracking-tight group-hover:text-white transition-colors duration-300">
                      {service}
                    </span>
                    <span className="text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      →
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal-text flex items-center gap-6 lg:justify-end w-full">
            {socialLink.map((s) => (
              <Magnetic key={s.name}>
                <a
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-500 shadow-lg"
                >
                  {s.icon}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Banner;
