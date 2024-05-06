import React, { useState } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import AddUpdateBreakTime from './add-update-break-time/AddUpdateBreakTime';
import BreakTimeListing from './break-time-table';
import { handleDocBreakTimeList, handleEditObject, handleUpdateDocBreakTime } from './config/BreakTimeSlice';
import { useDispatch } from 'react-redux';

const BreakTimeModalNew = ({ open, close }) => {
  const dispatch = useDispatch();

  const [isEdit, setIsEdit] = useState(false);

  const handleClose = () => {
    dispatch(handleDocBreakTimeList());
    dispatch(handleUpdateDocBreakTime());
    dispatch(handleEditObject(null));
    close();
    setIsEdit(false);
  };

  return (
    <>
      {open && (
        <>
          <MuiDialog
            open={open}
            close={() => handleClose()}
            title={isEdit ? '' : 'Appointment Breaks'}
            size="lg"
            height="30rem"
          >
            {isEdit ? <AddUpdateBreakTime setIsEdit={setIsEdit} /> : <BreakTimeListing setIsEdit={setIsEdit} />}
          </MuiDialog>
        </>
      )}
    </>
  );
};

export default BreakTimeModalNew;
