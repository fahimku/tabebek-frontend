import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import React, { useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import EditIcon from '@mui/icons-material/Edit';
import { t } from 'i18next';

const TableAction = ({ row, handleEdit }) => {
  const [menu, setMenu] = useState(null);
  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  return (
    <>
      <IconButton onClick={(event) => handleMenu(event)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="8rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              handleEdit(row);
              setMenu(null);
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('edit')}</ListItemText>
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default TableAction;
