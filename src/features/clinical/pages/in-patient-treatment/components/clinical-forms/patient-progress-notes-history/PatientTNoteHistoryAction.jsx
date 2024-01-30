import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch, useSelector } from 'react-redux';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import TreatmentNoteInvoicePDF from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteClinicalTreatmentNote } from 'src/features/clinical/config/ClinicalApi';
import { handleTreatmentNote, handleTreatmentNoteList } from 'src/features/clinical/config/ClinicalSlice';

const PatientTNoteHistoryAction = ({ singleNote, setOpen }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  // console.log('singleNote', singleNote?.staff_id);

  useEffect(() => {
    if (isConfirm) {
      setMenu(null);
      dispatch(DeleteClinicalTreatmentNote(singleNote?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleTreatmentNoteList({ type: 'delete', id: singleNote?.id }));
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    setMenu(null);
    dispatch(
      handleTreatmentNote({
        type: 'edit',
        singleObj: singleNote,
        id: singleNote?.template_note_id,
      })
    );
    setOpen(false);
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <InvoiceToolbar handleOpen={() => null}>
          <TreatmentNoteInvoicePDF invoice={singleNote} />
        </InvoiceToolbar>

        {singleNote?.clinic_note_status !== 'Finalize' && (
          <IconButton
            disabled={disabledStatus}
            sx={{ display: userData?.id === singleNote?.staff_id ? 'block' : 'none' }}
            onClick={(event) => {
              setMenu(event.currentTarget);
            }}
          >
            <MoreVertIcon />
          </IconButton>
        )}
        {(menu || singleNote?.clinic_note_status !== 'Finalize') && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {<MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
            {<MenuItem onClick={() => setOpenDelete(true)}>Delete</MenuItem>}
          </DropDown>
        )}
      </Box>
      {openDelete && (
        <MuiModal open={openDelete} text1="No" text2="Yes" close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
    </>
  );
};

export default PatientTNoteHistoryAction;
