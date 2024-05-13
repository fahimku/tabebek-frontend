import React from 'react';
import { IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const ClassAvailabilityTableAction = () => {
  return (
    <>
      <IconButton
      // disabled={row?.so_transaction || row?.package_transaction}
      // onClick={() => {
      //   dispatch(
      //     handleBreakRecurring({
      //       check: 'DELETEMAINITEM',
      //       index,
      //     })
      //   );
      // }}
      >
        <DeleteIcon />
      </IconButton>
    </>
  );
};

export default ClassAvailabilityTableAction;
