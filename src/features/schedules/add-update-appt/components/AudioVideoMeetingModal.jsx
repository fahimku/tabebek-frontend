import React from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import Meetings from 'src/Meetings';

const AudioVideoMeetingModal = ({ open, setOpen, title, duration }) => {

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
       <Meetings open={open} setOpen={setOpen} title={title} duration={duration}/>
      </MuiDialog>
    </>
  );
};

export default AudioVideoMeetingModal;