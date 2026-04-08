import React, { useState } from 'react';
import CalendarWidget from './components/CalendarWidget';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date(2022, 0, 1)); // Default to Jan 2022 as per inspiration
  const [selectionRange, setSelectionRange] = useState({ start: null, end: null });

  // Unique Feature: Theme switching based on preference or toggle
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle theme utility
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-slate-100'}`}>
      
      {/* Theme Toggle Button positioned out of the way */}
      <button 
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white dark:bg-slate-800 shadow-lg text-slate-700 dark:text-slate-300 hover:scale-110 transition-transform"
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? '☀️' : '🌙'}
      </button>

      <main className="w-full max-w-5xl mx-auto">
        <CalendarWidget 
          currentDate={currentDate} 
          setCurrentDate={setCurrentDate}
          selectionRange={selectionRange}
          setSelectionRange={setSelectionRange}
        />
      </main>

    </div>
  );
}

export default App;
