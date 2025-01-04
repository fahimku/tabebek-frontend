import React from 'react';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import WaitingAppointmentMain from '../../waiting';

const WaitingApptSidemodal = ({ open, close }) => {
  return (
    <>
      <MuiSideModal title="Waiting Appointments" open={open} close={close}>
        <WaitingAppointmentMain isModal={true} />
      </MuiSideModal>
    </>
  );
};

export default WaitingApptSidemodal;
