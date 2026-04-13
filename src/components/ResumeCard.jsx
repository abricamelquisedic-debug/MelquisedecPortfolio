import React from 'react';
import { Download } from 'lucide-react';

const ResumeCard = () => {
  return (
    <div className="group relative w-full h-full min-h-[400px] rounded-3xl overflow-hidden shadow-md border border-gray-200 bg-white cursor-pointer transition-all duration-300 hover:shadow-xl">
      
      <div 
        className="absolute inset-0 bg-cover bg-top transition-all duration-500 group-hover:scale-105 group-hover:blur-sm"
        style={{ backgroundImage: "url('/images/resume-preview.png')" }}
      >
          <div className="w-full h-full bg-gray-50 flex flex-col p-8 space-y-5 opacity-50">
              <div className="h-5 bg-gray-300 rounded w-1/2"></div>
              <div className="h-2 bg-gray-300 rounded w-3/4 mt-4"></div>
              <div className="h-2 bg-gray-300 rounded w-full"></div>
              <div className="h-2 bg-gray-300 rounded w-5/6"></div>
              <div className="h-2 bg-gray-300 rounded w-full mt-8"></div>
              <div className="h-2 bg-gray-300 rounded w-4/5"></div>
          </div>
      </div>

      <div className="absolute inset-0 bg-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center backdrop-blur-[2px]">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 drop-shadow-sm text-center px-4">
          Download Portfolio
        </h3>
        <a 
          href="/Melquisedec_Abrica_Resume.pdf" 
          download
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-md"
        >
          <Download size={20} /> Download PDF
        </a>
      </div>

    </div>
  );
};

export default ResumeCard;