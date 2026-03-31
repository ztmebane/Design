import { useState, useRef, useCallback, useEffect } from 'react';

export function useRestTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const intervalRef = useRef(null);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
    setSeconds(0);
    setTotalSeconds(0);
  }, []);

  const start = useCallback((durationSeconds) => {
    stop();
    setSeconds(durationSeconds);
    setTotalSeconds(durationSeconds);
    setIsRunning(true);

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setIsRunning(false);
          if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100, 50, 100]);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [stop]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { seconds, isRunning, totalSeconds, start, stop };
}
