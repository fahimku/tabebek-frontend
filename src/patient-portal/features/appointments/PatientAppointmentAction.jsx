import { Box, IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';
import {
  handleAptFrom,
  handleCalSlot,
  setApptModal,
} from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import { useDispatch } from 'react-redux';

const PatientAppointmentAction = ({ row }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);

  const handlePatientApptEdit = () => {
    console.log('row', row)
    setMenu(null);
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: row,
      })
    );
    // we can also do this with redux and can open new tab below one
    // navigate('/appointment', {
    //   state: {
    //     isApptFromPatientEdit: true,
    //     apptId: row?.id,
    //   },
    // });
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
