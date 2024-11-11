import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ViewSingleAppt } from '../features/schedules/add-update-appt/config/AddUpdateApptApi';
import { useParams } from 'react-router-dom';
import AudioVideoMeeting from './components/AudioVideoMeeting';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import { orgLogo } from 'src/constants/icons';

const MainMeeting = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
  // Check if id contains only numbers
  const isNumeric = /^\d+$/.test(id);

  if (id && isNumeric) {
    dispatch(ViewSingleAppt(id))
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
        if (!data?.success) {
          setError(true);
        }
      });
  } else {
    // Handle invalid id here if needed
    console.log("Invalid ID: Only numbers are allowed");
    setError(true);
    setLoading(false);
  }
}, [id, dispatch]);

  useEffect(() => {
    document.body.classList.add('meeting-active');
    return () => {
      document.body.classList.remove('meeting-active');
    };
  }, []);
  
  console.log(singleApptData, "singleApptData");

  if (error) {
    return "Error";
  }

  if (loading) {
    return "Loading";
  }

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: '#fff', color: '#000', boxShadow: 'none', borderBottom: '1px solid #ddd' }}>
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
        title={singleApptData?.telehealth_status}
        duration={singleApptData?.duration}
      />
    </>
  );
};

export default MainMeeting;