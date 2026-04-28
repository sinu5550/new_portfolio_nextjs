"use client";
import React from "react";
import { motion } from "framer-motion";

interface TextWaveProps {
  text: string;
  className?: string;
}

const TextWave: React.FC<TextWaveProps> = ({ text, className }) => {
  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex whitespace-nowrap mr-[0.3em]">
          {word.split("").map((char, cIdx) => (
            <motion.span
              key={cIdx}
              className="inline-block"
              whileHover={{
                y: -15,
                transition: { type: "spring", stiffness: 400, damping: 10 },
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
};

export default TextWave;
