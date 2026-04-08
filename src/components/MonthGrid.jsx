import React, { useMemo } from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, isSameMonth, isSameDay, isToday, 
  isWeekend, isWithinInterval, isBefore, isAfter, format
} from 'date-fns';
import { cn } from '../utils';
import { useHolidays } from '../hooks/useHolidays';
import HolidayLabel from './HolidayLabel';

export default function MonthGrid({ currentDate, selectionRange, setSelectionRange }) {
  
  const daysInGrid = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
    
    return eachDayOfInterval({ start: startDate, end: endDate });
  }, [currentDate]);

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const year = currentDate.getFullYear();
  const { holidays } = useHolidays(year);

  const holidaysMap = useMemo(() => {
    const map = new Map();
    if (holidays) {
      holidays.forEach(h => map.set(h.date, h.name || h.localName));
    }
    return map;
  }, [holidays]);

  const handleDayClick = (day) => {
    if (!selectionRange.start || (selectionRange.start && selectionRange.end)) {
      // Start a new selection
      setSelectionRange({ start: day, end: null });
    } else {
      // Complete the selection
      if (isBefore(day, selectionRange.start)) {
        setSelectionRange({ start: day, end: selectionRange.start });
      } else {
        setSelectionRange({ ...selectionRange, end: day });
      }
    }
  };

  const getDayClasses = (day) => {
    const isCurrentMonth = isSameMonth(day, currentDate);
    const isWknd = isWeekend(day);
    const isTdy = isToday(day);
    const isHoliday = holidaysMap.has(format(day, 'yyyy-MM-dd'));
    
    const isStart = selectionRange.start && isSameDay(day, selectionRange.start);
    const isEnd = selectionRange.end && isSameDay(day, selectionRange.end);
    const isBetween = selectionRange.start && selectionRange.end && 
                      isWithinInterval(day, { start: selectionRange.start, end: selectionRange.end }) &&
                      !isStart && !isEnd;

    return cn(
      "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center text-sm md:text-base cursor-pointer transition-all duration-200 select-none mx-auto rounded-full font-medium",
      // Non-current month styling
      !isCurrentMonth && "text-slate-300 dark:text-slate-600 font-normal",
      
      // Holiday styling (Place BEFORE selection styling so selections override it seamlessly via Tailwind-Merge)
      isCurrentMonth && isHoliday && "bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400 font-bold",
      // Current month default text
      isCurrentMonth && !isWknd && !isStart && !isEnd && !isBetween && !isHoliday && "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700",
      // Weekend styling (blue text like in reference, if current month)
      isCurrentMonth && isWknd && !isStart && !isEnd && !isBetween && !isHoliday && "text-calendar-primary hover:bg-calendar-primary/10",
      // Today highlight (subtle)
      isTdy && !isStart && !isEnd && "ring-2 ring-calendar-primary/30",
      
      // Selection states
      isBetween && "bg-calendar-selection-light dark:bg-sky-900/50 text-sky-800 dark:text-sky-200 rounded-none w-full",
      (isStart || isEnd) && "bg-calendar-primary text-white shadow-md z-10 scale-110",
      isStart && selectionRange.end && "rounded-r-none rounded-l-full",
      isEnd && selectionRange.start && "rounded-l-none rounded-r-full"
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full animate-fade-in" key={currentDate.toISOString()}>
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-4">
        {weekDays.map((day, idx) => (
          <div key={day} className={cn(
            "text-center text-xs sm:text-sm font-bold tracking-wider",
            idx >= 5 ? "text-calendar-primary" : "text-slate-500 dark:text-slate-400"
          )}>
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-y-2 sm:gap-y-4 flex-1 content-start">
        {daysInGrid.map((day, idx) => {
          
          // Connect selection visual gap for 'between' days
          const parentClass = cn(
            "flex items-center justify-center relative",
            selectionRange.start && selectionRange.end && 
            isWithinInterval(day, { start: selectionRange.start, end: selectionRange.end }) 
            && "before:absolute before:content-[''] before:w-full before:h-8 sm:before:h-10 md:before:h-12 before:bg-calendar-selection-light dark:before:bg-sky-900/50 before:-z-10",
            
            // Adjust background for start/end to connect the highlight
            selectionRange.start && selectionRange.end && isSameDay(day, selectionRange.start) && "before:w-1/2 before:right-0",
            selectionRange.start && selectionRange.end && isSameDay(day, selectionRange.end) && "before:w-1/2 before:left-0",
          );

          return (
            <div key={idx} className={parentClass}>
              <div 
                className={getDayClasses(day)}
                onClick={() => handleDayClick(day)}
              >
                {format(day, 'd')}
              </div>
              {holidaysMap.has(format(day, 'yyyy-MM-dd')) && (
                <HolidayLabel name={holidaysMap.get(format(day, 'yyyy-MM-dd'))} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
