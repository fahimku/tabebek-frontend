import React, { useRef } from 'react';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiDialog from 'src/components/form/MuiDialog';
import Meetings from 'src/Meetings';
import { Padding } from '@mui/icons-material';


const AudioVideoMeetingModal = ({ open, setOpen, title }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();  

  return (
    <>
      <MuiDialog
        title={title + " Meeting"}
        open={open}
        // close={() => {
        //   setOpen(!open);
        // }}
        size="md"
        // height="500px"
        className={"meetingWrapper"}
      >
       <Meetings open={open} setOpen={setOpen} title={title}/>
      </MuiDialog>
    </>
  );
};

export default AudioVideoMeetingModal;