import { createContext, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress'; // Import MUI CircularProgress
import Box from '@mui/material/Box'; // Import Box for centering the spinner

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({});
  const [loading, setLoading] = useState(true); // Loading state to manage loader

  const navigate = useNavigate();
  const { patientData, isOtpMatched } = useSelector((s) => s.PatientAuthSlice);
  const { pathname } = useLocation();
  const [, accessUrlPart] = pathname.split('/');
  const isPatientMeetingPath = pathname.includes("/patient-auth/meeting");
  
  useEffect(() => {
    setLoading(true); // Show loader while checking

    if (accessUrlPart === 'patient-portal') {
      if (!patientData || !patientData.accessToken || !isOtpMatched) {
        return navigate('/patient-auth/sign-in');
      }
    }
    if (accessUrlPart === 'patient-auth') {
      if (patientData && patientData.accessToken && isOtpMatched) {
        // setAuth(patientData);
        if(!isPatientMeetingPath){
          return navigate('/patient-portal/app');
        }
        
      }
    }
    setLoading(false); // Hide loader after checking
  }, [patientData, accessUrlPart, navigate]);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <CircularProgress size={60} color="primary" />
      </Box>
    );
  }

  return <AuthContext.Provider value={{ auth, setAuth }}>{children}</AuthContext.Provider>;
};

export default AuthContext;
