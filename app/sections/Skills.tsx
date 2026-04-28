"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../components/Magnetic";

// Images
import django from "@/public/images/skills/django.png";
import java from "@/public/images/skills/java.png";
import python from "@/public/images/skills/python.png";
import javascript from "@/public/images/skills/javascript.png";
import c from "@/public/images/skills/c.png";
import c_plus_plus from "@/public/images/skills/c++.png";
import react from "@/public/images/skills/react.png";
import express from "@/public/images/skills/express.png";
import git from "@/public/images/skills/git.png";
import firebase from "@/public/images/skills/firebase.png";
import mongodb from "@/public/images/skills/mongodb.png";
import typescript from "@/public/images/skills/typescript.png";
import vscode from "@/public/images/skills/vscode.png";

import TextWave from "../components/TextWave";

const Skills = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".skill-item", {
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        stagger: {
          each: 0.05,
          from: "random",
        },
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const allSkills = [
    { name: "Python", icon: python },
    { name: "C", icon: c },
    { name: "C++", icon: c_plus_plus },
    { name: "Java", icon: java },
    { name: "Django", icon: django },
    { name: "React", icon: react },
    { name: "TypeScript", icon: typescript },
    { name: "JavaScript", icon: javascript },
    { name: "MongoDB", icon: mongodb },
    { name: "Express", icon: express },
    { name: "Firebase", icon: firebase },
    { name: "VS Code", icon: vscode },
    { name: "Git", icon: git },
  ];

  return (
    <div id="skills" className="px-6 md:px-10 lg:px-20 my-32 relative" ref={containerRef}>
      <div className="mb-16 md:mb-24">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
          <TextWave text="Skills" /> <br/> <span className="text-primary"><TextWave text="& Tools." /></span>
        </h2>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 md:gap-8">
        {allSkills.map((skill) => (
          <Magnetic key={skill.name} className="skill-item">
            <div className="group relative aspect-square bg-[#111] rounded-2xl md:rounded-[2rem] flex flex-col items-center justify-center p-4 transition-colors duration-300 hover:bg-primary border border-white/5 overflow-hidden">
              <div className="relative w-10 h-10 md:w-16 md:h-16 mb-2 md:mb-4 group-hover:scale-110 transition-transform duration-500 z-10">
                <Image
                  src={skill.icon}
                  alt={skill.name}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors duration-300 z-10">
                {skill.name}
              </span>
              
              {/* Animated background on hover */}
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] z-0 mix-blend-difference" />
            </div>
          </Magnetic>
        ))}
      </div>
    </div>
  );
};

export default Skills;
