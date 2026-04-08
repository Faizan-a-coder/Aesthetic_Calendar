import React from 'react';

export default function HolidayLabel({ name }) {
  return (
    <div className="absolute bottom-0 w-full px-1 z-0 pointer-events-none flex justify-center pb-0.5">
      <span className="text-[10px] text-orange-600 font-medium leading-tight truncate dark:text-orange-400 drop-shadow-sm">
        {name}
      </span>
    </div>
  );
}
