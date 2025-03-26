import { useEffect, useRef } from 'react';

const useIdleTimer = (timeout = 30, onTimeout) => {
  const timerRef = useRef(null);
  const isPaused = useRef(false);
  // console.log({ timeout, onTimeout });

  const resetTimer = () => {
    if (!isPaused.current) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      if (typeof timeout === 'number' && timeout > 0) {
        timerRef.current = setTimeout(onTimeout, timeout * 1000);
      }
    }
  };

  const pause = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    isPaused.current = true;
  };

  const resume = () => {
    isPaused.current = false;
    resetTimer();
  };

  useEffect(() => {
    resetTimer();

    const events = ['mousemove', 'keydown', 'click'];
    events.forEach((event) => window.addEventListener(event, resetTimer));

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      events.forEach((event) => window.removeEventListener(event, resetTimer));
    };
  }, []);

  return { resetTimer, pause, resume };
};

export default useIdleTimer;
