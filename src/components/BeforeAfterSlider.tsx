import React, { useState, useRef, useCallback } from 'react';
import { BeforeAfterProject } from '../types';
import { SlidersHorizontal, MapPin, Clock, CheckCircle } from 'lucide-react';

interface BeforeAfterSliderProps {
  project: BeforeAfterProject;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ project }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xl font-sans">
      {/* Interactive Image Container */}
      <div 
        ref={containerRef}
        className="relative h-72 sm:h-96 w-full select-none overflow-hidden cursor-ew-resize group"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* AFTER Image (Background) */}
        <img 
          src={project.afterImage} 
          alt={`After ${project.title}`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-emerald-900/90 text-white font-bold text-xs px-3 py-1.5 rounded-full backdrop-blur-md shadow-md flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          AFTER WORK
        </div>

        {/* BEFORE Image (Clipped Overlay) */}
        <div 
          className="absolute top-0 left-0 bottom-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src={project.beforeImage} 
            alt={`Before ${project.title}`}
            referrerPolicy="no-referrer"
            className="absolute top-0 left-0 h-full max-w-none object-cover"
            style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
          />
          <div className="absolute top-4 left-4 bg-stone-900/90 text-white font-bold text-xs px-3 py-1.5 rounded-full backdrop-blur-md shadow-md">
            BEFORE WORK
          </div>
        </div>

        {/* Slider Divider Line & Drag Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-10 flex items-center justify-center cursor-ew-resize"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-10 h-10 rounded-full bg-emerald-900 text-amber-400 border-2 border-white shadow-2xl flex items-center justify-center -ml-5 transform group-hover:scale-110 transition-transform">
            <SlidersHorizontal className="w-5 h-5 rotate-90" />
          </div>
        </div>

        {/* Helper Hint */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-stone-950/70 text-white text-[11px] font-medium px-3 py-1 rounded-full backdrop-blur-sm pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
          Drag slider left or right to compare
        </div>
      </div>

      {/* Details Card Content */}
      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md">
            {project.serviceCategory}
          </span>
          <div className="flex items-center gap-3 text-xs text-stone-500 font-medium">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              {project.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-stone-400" />
              {project.duration}
            </span>
          </div>
        </div>

        <h3 className="text-xl font-bold font-serif text-emerald-950 mb-2">
          {project.title}
        </h3>
        <p className="text-stone-600 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Project Highlights Bullet Badges */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
          {project.details.map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-1 text-xs text-stone-700 bg-stone-100 px-2.5 py-1 rounded-lg font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
