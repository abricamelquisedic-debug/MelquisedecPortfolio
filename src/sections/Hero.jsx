import React, { useState } from 'react';
import BubbleText from '../components/BubbleText';
import { Phone, Mail, MessageCircle, Copy, CheckCircle2 } from 'lucide-react';

const Hero = () => {
  const [copiedItem, setCopiedItem] = useState(null);

  const handleCopy = (text, item) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(item);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <section className="flex flex-col items-start justify-center pb-6 pt-4">
      <p className="text-lg text-gray-500 mb-2 tracking-widest uppercase font-semibold">Portfolio</p>
      
      <BubbleText text="Melquisedec Abrica" />
      
      <p className="mt-4 text-xl text-gray-600 max-w-xl leading-relaxed">
        Bridging education, hardware repair, and software development.
      </p>

      <div className="flex flex-wrap gap-4 mt-6 text-gray-600 font-medium">
        <button onClick={() => handleCopy('+639317029275', 'phone')} className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-all group">
          <Phone size={18} /> <span>+639317029275</span>
          {copiedItem === 'phone' ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} className="text-gray-400 opacity-0 group-hover:opacity-100" />}
        </button>

        <button onClick={() => handleCopy('abricamelquisedic@gmail.com', 'email')} className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-all group">
          <Mail size={18} /> <span>abricamelquisedic@gmail.com</span>
          {copiedItem === 'email' ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} className="text-gray-400 opacity-0 group-hover:opacity-100" />}
        </button>

        <button onClick={() => handleCopy('+639317029275', 'viber')} className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-all group">
          <MessageCircle size={18} /> <span>Viber: +639317029275</span>
          {copiedItem === 'viber' ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} className="text-gray-400 opacity-0 group-hover:opacity-100" />}
        </button>
      </div>
    </section>
  );
};

export default Hero;