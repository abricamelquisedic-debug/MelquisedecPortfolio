import React from 'react';
import { motion } from 'framer-motion';

// Notice onClick added to this list right here ->
const BentoCard = ({ title, description, color, span, onClick }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={onClick}
      className={`p-6 rounded-3xl shadow-md ${color} ${span} flex flex-col justify-between transition-all ${
        onClick ? 'cursor-pointer hover:shadow-xl hover:ring-4 ring-white/50' : ''
      }`}
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
      
      {/* This only shows up if the card has an onClick function attached */}
      {onClick && (
        <p className="text-sm font-bold text-gray-700 mt-auto pt-4 group-hover:text-blue-600 transition-colors">
          Click to view details &rarr;
        </p>
      )}
    </motion.div>
  );
};

export default BentoCard;