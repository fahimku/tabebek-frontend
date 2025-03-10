import { IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Print, Visibility } from '@mui/icons-material';

const PatientFinInfoTableAction = () => {
  const [menu, setMenu] = useState(null);
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem>
            <ListItemIcon>
              <Visibility fontSize="small" />
            </ListItemIcon>
            <ListItemText>View</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <Print fontSize="small" />
            </ListItemIcon>
            <ListItemText>Print</ListItemText>
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default PatientFinInfoTableAction;
