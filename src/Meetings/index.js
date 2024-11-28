import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ViewSingleAppt } from '../features/schedules/add-update-appt/config/AddUpdateApptApi';
import { useParams, useNavigate } from 'react-router-dom';
import AudioVideoMeeting from './components/AudioVideoMeeting';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import { orgLogo } from 'src/constants/icons';
import store from 'src/services/store';
import { ViewAppointment } from 'src/patient-portal/features/appointments/config/PatientAptApi';
import { toast } from 'react-toastify';
import { Alert, CircularProgress } from '@mui/material';

const MainMeeting = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice); // Doctor data
  const { singleAptModelData } = useSelector((state) => state.PatientAptSlice); // Patient data
  const { userData } = useSelector((state) => state.AuthSlice); // Authenticated user

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const bearerToken = store?.getState()?.PatientAuthSlice?.patientData?.accessToken;
  const UserAccess = store?.getState()?.AuthSlice?.userData;  
  const { patientData, isOtpMatched } = useSelector((s) => s.PatientAuthSlice);

  
//   useEffect(() => {
//   // Check if id contains only numbers
//   const isNumeric = /^\d+$/.test(id);
//   if(bearerToken || UserAccess?.role_id){
//     if (id && isNumeric) {
//       if(UserAccess?.role_id) {
//         dispatch(ViewSingleAppt(id))
//         .unwrap()
//         .then(({ data }) => {
//           setLoading(false);
//           if (!data?.success) {
//             setError(true);
//           }
//         });
//       }
//       else {
//         dispatch(ViewAppointment(id))
//         .unwrap()
//         .then(({ data }) => {
//           if (data.success) {
//             setLoading(false);
//             if (!data?.success) {
//               setError(true);
//             }
//           }
//           else {
//             setLoading(false);
//             setError(true);
//           }
//         });
//       }
//     } else {
//       // Handle invalid id here if needed
//       console.log("Invalid ID: Only numbers are allowed");
//       setError(true);
//       setLoading(false);
//     }
//   }
//   else {
//     console.log("401 logout");
//     // navigate('/');
//   }
  
// }, [id, dispatch, bearerToken]);
useEffect(() => {
  const isNumeric = /^\d+$/.test(id);

  if (bearerToken || UserAccess?.role_id) {
    if (id && isNumeric) {
      // Doctor access
      if (UserAccess?.role_id) {
        dispatch(ViewSingleAppt(id))
          .unwrap()
          .then(({ data }) => {
            setLoading(false);
            if (!data?.success || data.data.id !== Number(id)) {
              // Ensure the ID matches the singleApptData.id
              setError(true);
            }
          })
          .catch(() => setError(true));
      }
      // Patient access
      else {
        dispatch(ViewAppointment(id))
          .unwrap()
          .then(({ data }) => {
            if (data.success && data.data.id === Number(id)) {
              setLoading(false);
            } else {
              setError(true);
            }
          })
          .catch(() => setError(true));
      }
    } else {
      console.log("Invalid ID: Only numbers are allowed");
      setError(true);
      setLoading(false);
    }
  } else {
    console.log("401 logout");
    // navigate('/'); // Redirect to login or home page
  }
}, [id, dispatch, bearerToken]);

  useEffect(() => {
    document.body.classList.add('meeting-active');
    return () => {
      document.body.classList.remove('meeting-active');
    };
  }, []);

  console.log(singleApptData, "singleApptData");
  console.log(singleAptModelData, "singleAptModelData");
  console.log(userData,"userData");
  console.log(patientData,"patientData");
  

  const isDoctor = UserAccess?.user_type === "User";
  const isPatient = !isDoctor;

  //Validate access
  const hasValidAccess =
    (isDoctor && singleApptData?.id === Number(id)) ||
    (isPatient && singleAptModelData?.id === Number(id));


  // Validate access based on appointment data and user role
  const hasValidUserAccess =
    (isDoctor &&
      singleApptData &&
      singleApptData.staff_id.id === UserAccess.id) ||
    (isPatient &&
      singleAptModelData &&
      singleAptModelData.patient_id === patientData.id)


  if (loading) {
    return <>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    </>;
  }

  if (error || !hasValidAccess) {
    return <Alert severity="error">Access Denied: Invalid or Unauthorized Access!</Alert>;
  }

  if (!hasValidUserAccess) {
    return <Alert severity="error"><b>User Not Allowed:</b> User Not Allowed In This Meeting</Alert>;
  }

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: '#fff', color: '#000', boxShadow: 'none'}}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Left side logo */}
          <Box component="img" src={orgLogo} alt="Organization Logo" sx={{ height: '3rem', display: 'flex', alignItems: 'center' }} />
          
          {/* Right side avatar */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Tooltip title="Open settings">
              <IconButton sx={{ p: 0 }}>
                <Avatar alt="User Avatar" src="/static/images/avatar/2.jpg" />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Content */}
      <AudioVideoMeeting 
        title={UserAccess?.role_id ? singleApptData?.telehealth_status : singleAptModelData?.telehealth_status}
        duration={UserAccess?.role_id ? singleApptData?.duration : singleAptModelData?.duration}
        username={UserAccess?.role_id ? singleApptData?.staff_id?.name : singleAptModelData?.patient_information?.patient_name}
        role={UserAccess?.role_id ? userData?.user_type : ""}
      />
    </>
  );
};

export default MainMeeting;