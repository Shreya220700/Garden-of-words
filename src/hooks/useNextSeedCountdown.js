import { useState, useEffect } from 'react';

/**
 * Custom hook that calculates time until next 6:00 AM
 * Returns formatted countdown string (e.g., "12h 34m")
 * Updates every minute
 */
export function useNextSeedCountdown() {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const nextSeed = new Date();
      
      // Set target time to 6:00 AM
      nextSeed.setHours(6, 0, 0, 0);
      
      // If it's already past 6:00 AM today, set target to 6:00 AM tomorrow
      if (now.getHours() >= 6) {
        nextSeed.setDate(nextSeed.getDate() + 1);
      }
      
      const diff = nextSeed - now;
      
      if (diff <= 0) {
        setTimeLeft('0h 0m');
        return;
      }
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      setTimeLeft(`${hours}h ${minutes}m`);
    };

    // Calculate immediately
    calculateTimeLeft();
    
    // Update every minute
    const interval = setInterval(calculateTimeLeft, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return timeLeft;
}
