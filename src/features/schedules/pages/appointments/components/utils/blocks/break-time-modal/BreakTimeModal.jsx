import { Grid } from '@mui/material';
import React, { useState } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import AddUpdateBreakTime from './add-update-break-time/AddUpdateBreakTime';
import BreakTimeListing from './break-time-table';

const BreakTimeModal = ({ open, close }) => {
  const [isEdit, setIsEdit] = useState(false);
  return (
    <>
      <MuiDialog open={open} close={close} title="Break Time" size="md" height="37rem">
        {isEdit ? <AddUpdateBreakTime setIsEdit={setIsEdit} /> : <BreakTimeListing setIsEdit={setIsEdit} />}
      </MuiDialog>
    </>
  );
};

export default BreakTimeModal;
