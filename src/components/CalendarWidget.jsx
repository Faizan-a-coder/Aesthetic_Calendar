import React from 'react';
import HeroSection from './HeroSection';
import NotesArea from './NotesArea';
import MonthGrid from './MonthGrid';
import { cn } from '../utils';

export default function CalendarWidget({ currentDate, setCurrentDate, selectionRange, setSelectionRange }) {
  
  return (
    <div className="relative w-full rounded-b-xl shadow-2xl bg-white dark:bg-slate-800 transition-colors duration-300 animate-slide-up flex flex-col group/calendar overflow-hidden">
      
      {/* Wall Calendar Top Spiral Binding Effect */}
      <div className="absolute top-0 left-0 w-full h-8 z-20 calendar-spiral opacity-90 drop-shadow-md"></div>
      
      {/* Hanging Pin Detail (Creative Liberty: adding a skeuomorphic element) */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-zinc-300 rounded-full shadow-sm z-30 flex items-end justify-center pb-1 border border-zinc-400">
        <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
      </div>

      <HeroSection currentDate={currentDate} setCurrentDate={setCurrentDate} />

      <div className="flex flex-col md:flex-row min-h-[400px]">
        {/* Notes side */}
        <div className="w-full md:w-1/3 p-6 md:p-8 md:pr-4">
          <NotesArea currentDate={currentDate} />
        </div>

        {/* Calendar Grid side */}
        <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col">
          <MonthGrid 
            currentDate={currentDate}
            selectionRange={selectionRange}
            setSelectionRange={setSelectionRange}
            setCurrentDate={setCurrentDate}
          />
        </div>
      </div>

    </div>
  );
}
