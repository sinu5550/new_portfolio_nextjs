"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Marquee({ text }: { text: string }) {
  return (
    <div className="relative w-full overflow-hidden flex whitespace-nowrap bg-white text-black py-4 border-y border-white/20 transform -rotate-2 scale-110 my-20">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 15,
        }}
      >
        <div className="flex gap-10 px-5 text-4xl md:text-6xl font-black uppercase tracking-tighter">
          <span>{text}</span>
          <span>•</span>
          <span>{text}</span>
          <span>•</span>
          <span>{text}</span>
          <span>•</span>
          <span>{text}</span>
          <span>•</span>
        </div>
        <div className="flex gap-10 px-5 text-4xl md:text-6xl font-black uppercase tracking-tighter">
          <span>{text}</span>
          <span>•</span>
          <span>{text}</span>
          <span>•</span>
          <span>{text}</span>
          <span>•</span>
          <span>{text}</span>
          <span>•</span>
        </div>
      </motion.div>
    </div>
  );
}
