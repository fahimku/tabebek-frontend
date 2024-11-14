import React, { useCallback, useState } from 'react';
import ReEnterPasswordModal from './ReEnterPasswordModal';
import useIdleTimer from 'src/hooks/useIdleTimer';
import { handleOpenPasswordPrompt, SignOut } from './config/AuthSlice';
import { useDispatch, useSelector } from 'react-redux';
import { UserSignIn } from './config/AuthApi';

const AutoLogout = () => {
  const dispatch = useDispatch();
  const { isPasswordPromptOpen, userData, deviceKey } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBU = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const timeInSec = Number(logedInBU?.setting?.auto_logout_time || 0) * 60;
  const seconds = timeInSec > 0 ? timeInSec : 4;

  const handleIdleTimeout = useCallback(() => {
    if (localStorage.getItem('bearerToken') && logedInBU?.id) {
      console.log({ logedInBU, timeInSec });
      dispatch(handleOpenPasswordPrompt(true));
      pauseIdleTimer();

      // Delay clearing storage to ensure the modal opens
      setTimeout(() => {
        // sessionStorage.clear();
        // localStorage.clear();
        // dispatch(SignOut()); // Ensure this occurs only if necessary
      }, 100); // 100 ms delay to allow modal to open
    }
  }, []);

  const handlePasswordSubmit = (password) => {
    const body = { email: userData?.email, password, login_type: 'web' || '', device_key: deviceKey };
    dispatch(UserSignIn(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleOpenPasswordPrompt(false));
          resumeIdleTimer();
        }
      });
  };

  // Use idle timer with a 30-second timeout and password prompt callback
  const {
    resetTimer: resetIdleTimer,
    pause: pauseIdleTimer,
    resume: resumeIdleTimer,
  } = useIdleTimer(600, handleIdleTimeout);

  return (
    <>
      <ReEnterPasswordModal open={isPasswordPromptOpen} onSubmit={handlePasswordSubmit} />
    </>
  );
};

export default AutoLogout;
