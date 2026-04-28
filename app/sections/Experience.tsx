"use client";
import React, { useEffect, useState, useRef } from "react";
import { Experience as ExperienceType } from "../../types/portfolio";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import TextWave from "../components/TextWave";
import ParticlesComponent from "../components/Particles";

const Experience = () => {
  const [experiences, setExperiences] = useState<ExperienceType[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/content", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          console.log("Experience data fetched:", data.profile?.experience);
          if (data.profile && data.profile.experience) {
            setExperiences(data.profile.experience);
          }
        } else {
          console.error("Failed to fetch experience: Status", res.status);
        }
      } catch (error) {
        console.error("Failed to fetch experience", error);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }
  }, []);

  return (
    <div id="exp" ref={containerRef} className="px-6 md:px-10 lg:px-20 my-32 relative overflow-hidden">
      <ParticlesComponent id="experience-particles" />
      <div className="mb-16 md:mb-24">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
          <TextWave text="Work" /> <br/> <span className="text-primary"><TextWave text="Experience." /></span>
        </h2>
      </div>

      <div className="flex flex-col border-t border-white/10">
        {experiences.length > 0 ? (
          experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative flex flex-col md:flex-row justify-between md:items-center border-b border-white/10 py-8 md:py-12 px-6 -mx-6 overflow-hidden transition-all duration-700"
            >
              {/* Hover Background */}
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
              
              <div className="relative z-10 flex-1 md:pr-10 mb-4 md:mb-0">
                <h3 className="text-3xl md:text-5xl font-bold tracking-tight group-hover:text-primary transition-colors duration-500">
                  {exp.role}
                </h3>
              </div>
              
              <div className="relative z-10 flex-1 flex flex-col md:items-end text-left md:text-right">
                <span className="text-xl md:text-3xl font-serif text-white/90 mb-2">
                  {exp.company}
                </span>
                <p className="text-xs md:text-sm text-gray-500 uppercase tracking-[0.3em] font-bold">
                  {exp.focus}
                </p>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-20 text-center text-white/20 uppercase tracking-widest font-bold">
            No experience data found in portfolio.json
          </div>
        )}
      </div>
    </div>
  );
};

export default Experience;
