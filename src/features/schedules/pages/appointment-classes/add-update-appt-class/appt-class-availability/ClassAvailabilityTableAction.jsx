import React from 'react';
import { IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleClassAvailabilityTable } from '../../config/ApptClassSlice';
import { useDispatch } from 'react-redux';

const ClassAvailabilityTableAction = ({ row, index }) => {
  const dispatch = useDispatch();
  return (
    <>
      <IconButton
        disabled={row?.delete_status}
        onClick={() => {
          dispatch(
            handleClassAvailabilityTable({
              check: 'deleteItem',
              mIndex: index,
            })
          );
        }}
      >
        <DeleteIcon />
      </IconButton>
    </>
  );
};

export default ClassAvailabilityTableAction;
