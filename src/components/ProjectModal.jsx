import React from 'react';
import { X, ExternalLink } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  // If no project is clicked, don't show the modal
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity">
      
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-2xl font-bold text-gray-800">{project.title}</h2>
          <button 
            onClick={onClose} 
            className="p-2 bg-white border border-gray-200 rounded-full hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
          
          {/* Section: Description */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-3 uppercase tracking-wide">Project Details</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line text-lg">
              {project.description}
            </p>
          </div>

          {/* Section: Links (Only shows if links exist) */}
          {project.links && project.links.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">Resources</h3>
              <div className="flex flex-wrap gap-4">
                {project.links.map((link, index) => (
                  <a 
                    key={index} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-sm"
                  >
                    <ExternalLink size={18} />
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Section: Photos (Only shows if photos exist) */}
          {project.photos && project.photos.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">Gallery</h3>
              <div className="flex gap-4 snap-x snap-mandatory overflow-x-auto pb-4">
                {project.photos.map((photo, index) => (
                  <img 
                    key={index} 
                    src={photo} 
                    alt={`${project.title} screenshot ${index + 1}`} 
                    className="h-[40vh] min-w-[85%] md:min-w-[60%] object-cover rounded-xl snap-center border border-gray-200 shadow-sm" 
                  />
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-2 text-center">Swipe or scroll to see more</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProjectModal;