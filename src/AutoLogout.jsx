import React, { useState } from 'react';
import useIdleTimer from './hooks/useIdleTimer';
import MuiModal from './components/ui/MuiModal';
import { useLocation, useNavigate } from 'react-router-dom';
import { handleFireBaseDeviceKey, SignOut } from './features/authentication/config/AuthSlice';

const AutoLogout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isPasswordPromptOpen, setPasswordPromptOpen] = useState(false);

  const handleIdleTimeout = () => {
    alert('You have been logged out due to inactivity.');
    sessionStorage.clear();
    localStorage.clear();
    window.location.reload();
    navigate('/auth/sign-in');
    dispatch(SignOut());
    dispatch(handleFireBaseDeviceKey(''));
    // setPasswordPromptOpen(true); // Show password prompt after timeout
    // pauseIdleTimer(); // Pause the timer while the prompt is open
  };

  const handlePasswordSubmit = (password) => {
    // Add logic to verify the password here
    if (password === 'yourCorrectPassword') {
      // Replace with actual authentication logic
      setPasswordPromptOpen(false);
      //   resumeIdleTimer(); // Resume timer after successful authentication
    } else {
      alert('Incorrect password. Please try again.');
    }
  };
  console.log({ pathname });
  // Use idle timer with a 30-second timeout and password prompt callback
  //   if (pathname !== '' || pathname !== '/auth/sign-in') {
  // }
  const {
    resetTimer: resetIdleTimer,
    pause: pauseIdleTimer,
    resume: resumeIdleTimer,
  } = useIdleTimer(10, handleIdleTimeout);

  return (
    <div>
      {/* <MuiModal size="xs" open={isPasswordPromptOpen} onClose={() => setPasswordPromptOpen(false)}></MuiModal> */}
    </div>
  );
};

export default AutoLogout;
