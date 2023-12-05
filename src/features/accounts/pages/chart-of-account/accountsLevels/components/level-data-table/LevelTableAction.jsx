import React from 'react';
import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import AddUpdateAccountLevel from '../AddUpdateAccountLevel';

const LevelTableAction = ({ row }) => {
  const [menu, setMenu] = useState(null);
  const [show, setShow] = useState(false);

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="6rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              setMenu(null);
              setShow(true);
            }}
          >
            Edit
          </MenuItem>
        </DropDown>
      )}
      {show && <AddUpdateAccountLevel open={show} close={() => setShow(false)} item={row} />}
    </>
  );
};

export default LevelTableAction;
