import { Button, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { StyledMenu } from 'src/services/shared/sharedStyle';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch } from 'react-redux';
import { handleApptFormType } from '../../config/PatitentSettingSlice';

const ApptConfirmationMenu = () => {
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        id="demo-customized-button"
        aria-controls={open ? 'demo-customized-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        variant="contained"
        disableElevation
        onClick={handleOpen}
        endIcon={<KeyboardArrowDownIcon />}
      >
        Create
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          'aria-labelledby': 'demo-customized-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem
          disableRipple
          onClick={() => {
            dispatch(handleApptFormType('Email'));
          }}
        >
          <AddIcon />
          Email
        </MenuItem>
        <MenuItem
          disableRipple
          onClick={() => {
            dispatch(handleApptFormType('SMS'));
          }}
        >
          <AddIcon />
          SMS
        </MenuItem>
      </StyledMenu>
    </>
  );
};

export default ApptConfirmationMenu;
