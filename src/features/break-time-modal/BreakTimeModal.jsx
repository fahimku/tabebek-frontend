import React, { useState } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import AddUpdateBreakTime from './add-update-break-time/AddUpdateBreakTime';
import BreakTimeListing from './break-time-table';

const BreakTimeModalNew = ({ open, close }) => {
  const [isEdit, setIsEdit] = useState(false);

  return (
    <>
      {open && (
        <>
          <MuiDialog open={open} close={close} title={isEdit ? '' : 'Appointment Breaks'} size="md" height="30rem">
            {isEdit ? <AddUpdateBreakTime setIsEdit={setIsEdit} /> : <BreakTimeListing setIsEdit={setIsEdit} />}
          </MuiDialog>
        </>
      )}
    </>
  );
};

export default BreakTimeModalNew;
