"use client";
import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { MoveUp } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import Magnetic from "../components/Magnetic";

const ScrollToUp = () => {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed right-4 bottom-4 md:right-8 md:bottom-8 z-[60] transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}>
      <Magnetic>
        <Link
          to="home"
          smooth={true}
          duration={800}
          className="relative w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center cursor-pointer group hover:bg-white transition-colors duration-500"
        >
          {/* Circular Progress */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              className="md:hidden opacity-0 group-hover:opacity-100 transition-opacity"
              stroke="white"
              strokeWidth="2"
              fill="transparent"
              style={{ pathLength: scrollYProgress, stroke: "#3b82f6" }}
            />
            <motion.circle
              cx="32"
              cy="32"
              r="30"
              className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity"
              stroke="white"
              strokeWidth="2"
              fill="transparent"
              style={{ pathLength: scrollYProgress, stroke: "#3b82f6" }}
            />
          </svg>
          
          <MoveUp className="text-white group-hover:text-black transition-colors duration-500 w-5 h-5 md:w-6 md:h-6" />
        </Link>
      </Magnetic>
    </div>
  );
};

export default ScrollToUp;
