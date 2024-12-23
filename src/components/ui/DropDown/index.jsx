import React from 'react';
import { Menu, MenuItem, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { t } from 'i18next';

const DropDown = ({ ddlist, control, setcontrol, mtop, children, ddWidth }) => {
  const newSx = {
    // "& .MuiPopover-paper": {
    //   boxShadow: "none !important",
    //   border: (t) => `1px solid ${t.palette.grey[300]}`,
    // },
    // minWidth:'12.5rem',

    '& .MuiSvgIcon-root': {
      color: 'gray !important',
    },
    '.MuiListItemIcon-root': {
      marginRight: '0',
    },
    '& .MuiMenu-list': {
      // width: ddWidth || '100%',
      minWidth: ddWidth || '8.5rem',
      // padding: "0 !important",
      // '& .MuiMenuItem-root': {
      //   fontSize: '1rem',
      //   paddingY: '3px ',
      //   paddingLeft: '.5rem ',
      //   paddingRight: '1.5rem',
      // },
    },
    // mt: mtop || '2.7rem',
  };

  return (
    <Menu
      id="menu-appbar"
      anchorEl={control}
      elevation={0}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      keepMounted
      sx={newSx}
      open={Boolean(control)}
      onClose={() => setcontrol(null)}
    >
      {children}
      {ddlist?.length !== 0 &&
        ddlist?.map((ddItem) => (
          <MenuItem key={ddItem.id} component={Link} to={ddItem.to} onClick={() => setcontrol(null)}>
            <Typography
              textTransform="capitalize"
              sx={{
                fontSize: '1rem',
              }}
            >
              {t(ddItem.title)}
            </Typography>
          </MenuItem>
        ))}
    </Menu>
  );
};

export default DropDown;
