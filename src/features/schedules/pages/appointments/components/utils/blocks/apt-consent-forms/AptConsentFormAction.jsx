import { IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import SendToPatientConsentModal from './SendToPatientConsentModal';

const AptConsentFormAction = ({ row }) => {
  const [menu, setMenu] = useState(null);
  const [show, setShow] = useState(false);



  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="9rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              setMenu(null);
              setShow(true);
            }}
          >
            Send To Patient
          </MenuItem>
          <MenuItem>Archive</MenuItem>
        </DropDown>
      )}

      {show && <SendToPatientConsentModal open={show} close={() => setShow(false)} row={row} />}
    </>
  );
};

export default AptConsentFormAction;
