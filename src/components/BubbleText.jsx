import React from 'react';
import { motion } from 'framer-motion';

const BubbleText = ({ text }) => {
  return (
    <h1 className="text-5xl md:text-6xl font-bold flex flex-wrap cursor-default">
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          whileHover={{ scale: 1.3, color: "#2563EB", transition: { type: "spring", stiffness: 300 } }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </h1>
  );
};

export default BubbleText;