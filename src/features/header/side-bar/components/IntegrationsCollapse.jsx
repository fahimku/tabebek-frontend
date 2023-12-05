import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { Avatar, Tooltip } from '@mui/material';
import DropDown from '../../../../components/ui/DropDown';
import { useNavigate } from 'react-router-dom';

const IntegrationsCollapse = ({ drawerOpen }) => {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const [showDropDown, setShowDropDown] = React.useState(null);

  const handleClick = (e) => {
    if (drawerOpen) {
      setOpen(!open);
    } else {
      setShowDropDown(e.currentTarget);
    }
  };
  return (
    <>
      <Tooltip placement="right" title={drawerOpen ? '' : 'Integrations'}>
        <ListItemButton
          onClick={handleClick}
          sx={{
            px: 2.5,
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: 3,
              width: 22,
            }}
          >
            <Avatar src="/assets/icons/navbar/ic_settings.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} />
          </ListItemIcon>
          <ListItemText primary="Integrations" />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </Tooltip>
      {drawerOpen ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{ pl: 5 }}
              onClick={() => {
                navigate('/waseel-integration');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: 3,
                  width: 16,
                }}
              >
                <Avatar
                  src="/assets/icons/navbar/ic_organization.svg"
                  sx={{ width: 1, height: 1, borderRadius: '0' }}
                />
              </ListItemIcon>
              <ListItemText primary="Waseel Integration" />
            </ListItemButton>
            <ListItemButton
              sx={{ pl: 5 }}
              onClick={() => {
                navigate('/waseel-integration');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: 3,
                  width: 16,
                }}
              >
                <Avatar
                  src="/assets/icons/navbar/ic_business_unit.svg"
                  sx={{ width: 1, height: 1, borderRadius: '0' }}
                />
              </ListItemIcon>
              <ListItemText primary="nphies integration" />
            </ListItemButton>
          </List>
        </Collapse>
      ) : (
        <DropDown ddlist={linkList} ddWidth="10rem" control={showDropDown} setcontrol={setShowDropDown} />
      )}
    </>
  );
};

export default IntegrationsCollapse;

const linkList = [
  {
    id: 0,
    title: 'Organization',
    to: '/company',
  },
  {
    id: 1,
    title: 'Business units',
    to: '/business-unit',
  },
];
