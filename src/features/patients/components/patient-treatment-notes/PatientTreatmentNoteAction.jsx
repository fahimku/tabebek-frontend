import { Box, IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import { InvoiceToolbar } from '../../utils/patient-treatmentnotes/treatmentnote-print';
import TreatmentNoteInvoicePDF from '../../utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import { handlePatientTreatmentForm } from '../../config/PatientSlice';

const PatientTreatmentNoteAction = ({ singleNote, setIsCreate }) => {
  const dispatch = useDispatch();

  const [menu, setMenu] = useState(null);

  const handleEdit = () => {
    setIsCreate(true);
    dispatch(
      handlePatientTreatmentForm({
        type: 'edit',
        singleObj: singleNote,
        id: singleNote?.id,
      })
    );
  };

  const handleOpen = () => {};

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <InvoiceToolbar handleOpen={handleOpen}>
          <TreatmentNoteInvoicePDF invoice={singleNote} />
        </InvoiceToolbar>
        <IconButton
          onClick={(event) => {
            setMenu(event.currentTarget);
          }}
        >
          <MoreVertIcon />
        </IconButton>
        {menu && singleNote?.clinic_note_status !== 'Finalize' && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {singleNote?.clinic_note_status !== 'Finalize' && <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>}
          </DropDown>
        )}
      </Box>
    </>
  );
};

export default PatientTreatmentNoteAction;
