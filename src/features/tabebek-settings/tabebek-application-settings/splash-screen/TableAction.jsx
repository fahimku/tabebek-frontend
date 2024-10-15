import React, { useState } from 'react';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import EditIcon from '@mui/icons-material/Edit';

const TableAction = ({ handleEdit, row }) => {
  const [menu, setMenu] = useState(false);

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              handleEdit(row);
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText> Edit</ListItemText>
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default TableAction;
