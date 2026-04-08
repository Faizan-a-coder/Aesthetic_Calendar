import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

export default function NotesArea({ currentDate }) {
  // Use month-year as the key for storing notes
  const storageKey = `calendar_notes_${format(currentDate, 'yyyy_MM')}`;
  
  const [notes, setNotes] = useState('');

  // Load notes when the month changes
  useEffect(() => {
    const savedNotes = localStorage.getItem(storageKey);
    if (savedNotes) {
      setNotes(savedNotes);
    } else {
      setNotes('');
    }
  }, [storageKey]);

  const handleNotesChange = (e) => {
    const newNotes = e.target.value;
    setNotes(newNotes);
    localStorage.setItem(storageKey, newNotes);
  };

  return (
    <div className="h-full flex flex-col">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4 whitespace-nowrap">
        Notes
      </h3>
      <div className="flex-1 relative min-h-[200px] notebook-lines rounded-md overflow-hidden bg-transparent">
        <textarea
          value={notes}
          onChange={handleNotesChange}
          placeholder="Jot down your plans..."
          className="absolute inset-0 w-full h-full resize-none outline-none bg-transparent pt-[4px] pl-2 leading-[32px] text-slate-700 dark:text-slate-300 placeholder:text-slate-400/50 notes-scrollbar"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
