import { IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import { handlePatientJson } from '../../config/ApptClassSlice';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';

const AssignedPatientsTableAction = ({ index, viewOnly }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handlePatientJson({
          check: 'patientDelete',
          pIndex: index,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  return (
    <>
      <IconButton disabled={viewOnly} onClick={() => setOpenDelete(true)}>
        <DeleteIcon />
      </IconButton>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};
export default AssignedPatientsTableAction;
