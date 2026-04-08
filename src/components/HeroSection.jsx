import React from 'react';
import { format, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils';

export default function HeroSection({ currentDate, setCurrentDate }) {
  
  const handlePrevMonth = () => {
    setCurrentDate(prev => subMonths(prev, 1));
  };
  
  const handleNextMonth = () => {
    setCurrentDate(prev => addMonths(prev, 1));
  };

  // We'll use a placeholder hero image if none is provided, or the one we generated
  // Creative liberty: using unsplash source related to month/season could be cool, but we stick to a static beautiful image for now.
  const imageUrl = "/hero-image.png"; 

  return (
    <div className="relative w-full h-64 sm:h-80 md:h-[400px] overflow-hidden group">
      {/* Background Image */}
      <img 
        src={imageUrl} 
        alt="Calendar Hero Mountain"
        className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
        onError={(e) => {
          // Fallback if local image is missing
          e.currentTarget.src = "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2000&auto=format&fit=crop";
        }}
      />

      {/* Decorative Diagonal Shape */}
      <div className="absolute bottom-0 w-full h-32 overflow-hidden z-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute bottom-0">
          <polygon fill="currentColor" points="0,100 100,0 100,100" className="text-calendar-primary" />
        </svg>
      </div>
      
      {/* Secondary abstract triangle */}
      <div className="absolute bottom-0 w-full h-32 overflow-hidden z-[5] pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute bottom-0 opacity-80">
          <polygon fill="currentColor" points="0,60 40,100 0,100" className="text-calendar-primary-hover" />
        </svg>
      </div>

      <div className="absolute bottom-0 w-full h-16 overflow-hidden z-20 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute bottom-0">
          <polygon fill="currentColor" points="0,100 40,50 100,100" className="text-white dark:text-slate-800 transition-colors duration-300" />
        </svg>
      </div>


      {/* Month / Year Text and Navigation */}
      <div className="absolute bottom-4 right-8 z-30 flex flex-col items-end text-white">
        <span className="text-lg md:text-xl font-medium tracking-widest opacity-90">
          {format(currentDate, 'yyyy')}
        </span>
        <div className="flex items-center gap-2 mt-1">
          <button 
            onClick={handlePrevMonth}
            className="p-1 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm"
            aria-label="Previous Month"
          >
            <ChevronLeft size={24} />
          </button>
          
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wider min-w-[140px] text-center drop-shadow-md animate-fade-in" key={currentDate.toISOString()}>
            {format(currentDate, 'MMMM')}
          </h2>

          <button 
            onClick={handleNextMonth}
            className="p-1 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm"
            aria-label="Next Month"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
