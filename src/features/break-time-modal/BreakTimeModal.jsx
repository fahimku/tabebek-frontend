import { Button, Grid } from '@mui/material';
import React, { useState } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import AddUpdateBreakTime from './add-update-break-time/AddUpdateBreakTime';
import BreakTimeListing from './break-time-table';

// const BreakTimeModalNew = ({ open, close }) => {
const BreakTimeModalNew = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [open, setOpen] = useState(true);

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        open me
      </Button>
      {open && (
        <>
          <MuiDialog
            open={open}
            close={() => {
              setOpen(false);
            }}
            title=""
            size="md"
            height="37rem"
          >
            {isEdit ? <AddUpdateBreakTime setIsEdit={setIsEdit} /> : <BreakTimeListing setIsEdit={setIsEdit} />}
          </MuiDialog>
        </>
      )}
    </>
  );
};

export default BreakTimeModalNew;
