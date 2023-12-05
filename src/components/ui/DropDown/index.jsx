import React from 'react';
import { Menu, MenuItem, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { t } from 'i18next';

const DropDown = ({ ddlist, control, setcontrol, mtop, children, ddWidth }) => (
  <Menu
    id="menu-appbar"
    anchorEl={control}
    anchorOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    keepMounted
    sx={{
      // "& .MuiPopover-paper": {
      //   boxShadow: "none !important",
      //   border: (t) => `1px solid ${t.palette.gray.light}`,
      // },
      '& .MuiMenu-list': {
        width: ddWidth || 'auto',
        // padding: "0 !important",
        '& .MuiMenuItem-root': {
          fontSize: '1rem',
          padding: '3px 10px !important',
        },
      },
      mt: mtop || '2.7rem',
    }}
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

export default DropDown;
