import { useState, useEffect } from 'react';

const FALLBACK_INDIAN_HOLIDAYS = (year) => [
  { date: `${year}-01-26`, name: 'Republic Day' },
  { date: `${year}-05-01`, name: 'Labour Day' },
  { date: `${year}-08-15`, name: 'Independence Day' },
  { date: `${year}-10-02`, name: 'Gandhi Jayanti' },
  { date: `${year}-12-25`, name: 'Christmas Day' }
];

export function useHolidays(year) {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!year) return;
    
    setLoading(true);
    fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/IN`)
      .then(res => {
        if (res.status === 204) {
          return FALLBACK_INDIAN_HOLIDAYS(year);
        }
        if (!res.ok) throw new Error('Failed to fetch holidays');
        return res.json();
      })
      .then(data => {
        setHolidays(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('API Error, using fallback holidays:', err);
        setHolidays(FALLBACK_INDIAN_HOLIDAYS(year));
        setError(err);
        setLoading(false);
      });
  }, [year]);

  return { holidays, loading, error };
}
