import { useCallback, useEffect, useState } from 'react';
import { currentTime } from 'src/constants/helper';

const useTabActive = () => {
  const [visibilityState, setVisibilityState] = useState(true);
  const [time, setTime] = useState('');

  const handleVisibilityChange = useCallback(() => {
    setVisibilityState(document.visibilityState === 'visible');
    setTime(document.visibilityState === 'visible' ? '' : currentTime());
  }, []);

  useEffect(() => {
    document.addEventListener('visibilitychange', handleVisibilityChange);
   
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return { visibilityState, time };
};

export default useTabActive;
