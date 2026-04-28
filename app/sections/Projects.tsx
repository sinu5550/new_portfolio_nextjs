"use client";
import React, { useEffect, useState, useRef } from "react";
import SectionTitile from "../shared/SectionTitile";
import { Project } from "../../types/portfolio";
import { Github, ExternalLink, Database, LayoutDashboard, Server } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

import Image from "next/image";
import Magnetic from "../components/Magnetic";
import TextWave from "../components/TextWave";

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState("All");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/content", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          console.log("Projects data fetched:", data.projects);
          if (data.projects) {
            setProjects(data.projects);
          }
        } else {
          console.error("Failed to fetch projects: Status", res.status);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
      }
    }
    fetchData();
  }, []);

  const allTechs = Array.from(
    new Set(projects.flatMap((p) => p.tech))
  );

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.tech.includes(filter));

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }
  }, []);

  return (
    <div id="projects" className="px-6 md:px-10 lg:px-20 my-32 relative">
      <div className="relative" ref={containerRef}>
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-6">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
            <TextWave text="Selected" /> <br/> <span className="text-primary"><TextWave text="Projects." /></span>
          </h2>
          {/* Filters */}
          <div className="flex flex-wrap gap-2 md:justify-end">
            {["All", ...allTechs].map((tech) => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-500 ${
                  filter === tech
                    ? "bg-white text-black"
                    : "bg-transparent border border-white/20 text-white hover:border-white"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`project-card group relative rounded-[2.5rem] overflow-hidden bg-[#0a0a0a] border border-white/5 flex flex-col ${index % 3 === 0 ? 'md:col-span-2' : ''}`}
              >
                {/* Project Image Wrapper */}
                <div className={`relative w-full overflow-hidden ${index % 3 === 0 ? 'h-[300px] md:h-[500px]' : 'aspect-[4/3]'}`}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="project-image object-cover object-top hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                  ) : (
                    <div className="project-image absolute inset-0 bg-gradient-to-br from-primary/20 via-[#111] to-black flex items-center justify-center p-12">
                      <span className="text-7xl md:text-9xl font-black text-white/5 uppercase select-none">{project.title}</span>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center font-bold uppercase tracking-tighter scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                      View
                    </div>
                  </div>
                </div>
                
                {/* Content Area */}
                <div className="flex-grow flex flex-col bg-[#0a0a0a] p-8 md:p-12 relative z-10">
                  <div className="mb-6">
                    <p className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">
                      {project.category}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 mb-8">
                    <h3 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 font-serif text-lg md:text-xl leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-white/60 rounded-full border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links - Pushed to bottom */}
                  <div className="mt-auto pt-8 border-t border-white/10 flex flex-wrap gap-6">
                    {Object.entries(project.links).map(([key, url]) => {
                      if (!url || url === "#") return null;
                      
                      const isLive = key === "live" || key === "userApp";
                      const Icon = isLive ? ExternalLink : Github;
                      const label = key === "live" ? "Live" : key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                      
                      return (
                        <Magnetic key={key}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest transition-all duration-500 shadow-lg group/link ${
                              isLive ? "hover:bg-white hover:text-primary" : "hover:bg-white hover:text-black"
                            }`}
                          >
                            <Icon size={14} className="group-hover/link:scale-110 transition-transform" />
                            <span>{label}</span>
                          </a>
                        </Magnetic>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-white/20 uppercase tracking-widest font-bold">
              No projects found in portfolio.json
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
