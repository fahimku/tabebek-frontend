import React from 'react';
import ReEnterPasswordModal from './ReEnterPasswordModal';
import useIdleTimer from 'src/hooks/useIdleTimer';
import { handleOpenPasswordPrompt } from './config/AuthSlice';
import { useDispatch, useSelector } from 'react-redux';

const AutoLogout = () => {
  const dispatch = useDispatch();
  const { isPasswordPromptOpen } = useSelector((state) => state.AuthSlice);
  const buList = JSON.parse(localStorage.getItem('bu_settings'));
  const logedInBU = buList?.length > 0 ? buList[0] : null;
  var timeInSec = 0;
  if (logedInBU?.setting?.auto_logout_time !== 'Never' && typeof logedInBU?.setting?.auto_logout_time === 'string') {
    timeInSec = Number(logedInBU?.setting?.auto_logout_time?.split(' ')[0] || 0) * 60;
  }
  const buSeconds = timeInSec > 0 ? timeInSec : null;
  // const buSeconds = 1;  

  const handleIdleTimeout = () => {
    if (localStorage.getItem('bearerToken') && logedInBU?.id && buSeconds) {
      dispatch(handleOpenPasswordPrompt(true));
      pauseIdleTimer();
    }
  };

  // Use idle timer only if seconds are valid
  const {
    resetTimer: resetIdleTimer,
    pause: pauseIdleTimer,
    resume: resumeIdleTimer,
  } = useIdleTimer(buSeconds, handleIdleTimeout, buSeconds !== null);

  return (
    <>
      <ReEnterPasswordModal open={isPasswordPromptOpen} resumeIdleTimer={resumeIdleTimer} />
    </>
  );
};

export default AutoLogout;
