"use client";
import React, { useEffect, useState, useRef } from "react";
import { Profile } from "../../types/portfolio";
import Image from "next/image";
import profileImg from "@/public/images/profile.png";
import Magnetic from "../components/Magnetic";
import TextWave from "../components/TextWave";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const AboutMe = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);

    async function fetchData() {
      try {
        const res = await fetch("/api/content", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setProfile(data.profile || null);
        }
      } catch (error) {
        console.error("Failed to fetch profile", error);
      }
    }
    fetchData();

    return () => ctx.revert();
  }, []);

  if (!profile) return null;

  const statsList = profile?.stats || [];

  return (
    <div
      id="about"
      ref={containerRef}
      className="px-6 md:px-10 lg:px-20 my-40"
    >
      <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        {/* Left - Image & Title */}
        <div className="lg:col-span-6 space-y-12">
          <div className="about-reveal">
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-12">
              <TextWave text="About" /> <br/> <span className="text-primary"><TextWave text="Me." /></span>
            </h2>
          </div>
          
          <Magnetic className="about-reveal inline-block w-full">
            <div className="about-image-parallax relative w-full max-w-md aspect-[4/5] rounded-[3rem] overflow-hidden border-2 border-white/10 group">
              <Image
                src={profileImg}
                alt="Intisar Ahmed Siyan"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-50 group-hover:opacity-0 transition-opacity duration-700" />
            </div>
          </Magnetic>
        </div>

        {/* Right - Content & Stats */}
        <div className="lg:col-span-6 space-y-12">
          <div className="space-y-8 font-serif text-xl md:text-3xl text-gray-300 leading-relaxed about-reveal">
            <p>
              I am a passionate programmer and web developer, specializing in React and modern JavaScript frameworks. I love writing clean, efficient, and scalable code, always striving to optimize performance and enhance user experience.
            </p>
            <p className="text-gray-500 italic">
              "Programming is more than just writing code for me—it's about innovation. From crafting seamless UI/UX experiences to optimizing backend architecture, I enjoy the challenge of turning complex ideas into reality."
            </p>
          </div>

          <div className="h-[1px] w-full bg-white/10 about-reveal" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 about-reveal">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">Education</h3>
              <p className="text-2xl md:text-3xl font-bold tracking-tight">
                {profile?.education || "B.Sc. in CSE"}
              </p>
            </div>

            {statsList.map((stat, index) => {
              const match = stat.match(/^([\d,+]+\+?)\s*(.*)/);
              const numberPart = match ? match[1] : "";
              const textPart = match ? match[2] : stat;

              return (
                <div key={index}>
                  <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">
                    {index === 0 ? "Development" : "Achievements"}
                  </h3>
                  <div className="flex flex-col">
                    {numberPart && <span className="text-primary text-5xl font-black mb-2">{numberPart}</span>}
                    <span className="font-serif text-xl text-gray-400 leading-snug">{textPart}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
