import { Box, IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';

const PatientAppointmentAction = ({ row }) => {
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);

  const handlePatientApptEdit = () => {
    // we can also do this with redux and can open new tab
    navigate('/appointment', {
      state: {
        isApptFromPatientEdit: true,
        apptId: row?.id,
      },
    });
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
        {/* <InvoiceToolbar handleOpen={handleOpen}>
          <TreatmentNoteInvoicePDF invoice={row} />
        </InvoiceToolbar> */}
        <IconButton
          onClick={(event) => {
            setMenu(event.currentTarget);
          }}
        >
          <MoreVertIcon />
        </IconButton>
        {menu && row?.clinic_note_status !== 'Finalize' && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {row?.clinic_note_status !== 'Finalize' && (
              <MenuItem onClick={() => handlePatientApptEdit()}>Edit</MenuItem>
            )}
          </DropDown>
        )}
      </Box>
    </>
  );
};

export default PatientAppointmentAction;
