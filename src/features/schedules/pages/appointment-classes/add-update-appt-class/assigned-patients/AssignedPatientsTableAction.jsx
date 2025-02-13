import { IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import { handlePatientJson } from '../../config/ApptClassSlice';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteClassPatient } from 'src/features/schedules/class-appointments/config/ClassApptApi';
import { useSelector } from 'react-redux';

const AssignedPatientsTableAction = ({ row, index, viewOnly }) => {
  const dispatch = useDispatch();
  const { classApptObj } = useSelector((state) => state.ClassApptSlice);

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  console.log(row, classApptObj);

  const body = {
    patient_id: row?.patientData?.patient_id,
    class_id: classApptObj?.class_id,
    recurring_appt_it: classApptObj?.id,
    section: 'Recurring',
  };

  useEffect(() => {
    if (isConfirm) {
      if (row?.patientData?.status === 'prev') {
        dispatch(DeleteClassPatient(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handlePatientJson({
                  check: 'patientDelete',
                  pIndex: index,
                })
              );
            }
          });
      } else {
        dispatch(
          handlePatientJson({
            check: 'patientDelete',
            pIndex: index,
          })
        );
      }
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  // const isDisabled = row?.patientData?.status === 'prev';

  return (
    <>
      {/* <IconButton disabled={viewOnly || isDisabled} onClick={() => setOpenDelete(true)}> */}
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
