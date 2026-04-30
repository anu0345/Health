import { useState, useEffect, useRef } from "react";

export function useCounter(target, started, duration = 2500) {
  const [val, setVal] = useState(0);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    // ALWAYS reset to 0 first
    setVal(0);
    
    if (!started) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    // Small delay before starting to ensure user sees the 0
    const startDelay = setTimeout(() => {
      const animate = (timestamp) => {
        if (!startTimeRef.current) {
          startTimeRef.current = timestamp;
        }

        const elapsed = timestamp - startTimeRef.current;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing for smooth animation
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        
        const currentValue = Math.floor(easedProgress * target);
        setVal(currentValue);

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setVal(target);
        }
      };

      startTimeRef.current = null;
      animationRef.current = requestAnimationFrame(animate);
    }, 200); // 200ms delay to show 0 clearly

    return () => {
      clearTimeout(startDelay);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [started, target, duration]);

  return val;
}