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
import { useSelector } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { Icon } from '@iconify/react';
import { t } from 'i18next';
import { bull } from 'src/services/shared/sharedStyle';
import accountBalanceOutline from '@iconify/icons-material-symbols/account-balance-outline';

const AccountCollapse = ({ drawerOpen, moduleName, setModuleName }) => {
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services } = roleHasPermissionList;

  const [open, setOpen] = React.useState(false);
  const [showDropDown, setShowDropDown] = React.useState(null);
  const [subModuleName, setSubModuleName] = React.useState('');

  const handleClick = (e) => {
    if (drawerOpen) {
      setOpen(!open);
    } else {
      setShowDropDown(e.currentTarget);
    }
  };

  return (
    <>
      <Tooltip placement="right" title={drawerOpen ? '' : 'Accounts'}>
        <ListItemButton
          selected={
            moduleName === 'Account' && (subModuleName === 'Chart Of Accounts' || subModuleName === 'Cost Center')
          }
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
            <Icon icon={accountBalanceOutline} width={24} height={24} />
          </ListItemIcon>
          <ListItemText primary={t('Accounts')} />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </Tooltip>
      {drawerOpen ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'Chart Of Accounts' && moduleName === 'Account'}
              onClick={() => {
                setModuleName('Account');
                setSubModuleName('Chart Of Accounts');
                navigate('/accounts');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: 3,
                  width: 16,
                }}
              >
                {bull}
              </ListItemIcon>
              <ListItemText primary="Chart Of Accounts" />
            </ListItemButton>

            <PermissionsGate access={services?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'Cost Center' && moduleName === 'Account'}
                onClick={() => {
                  setModuleName('Account');
                  setSubModuleName('Cost Center');
                  navigate('/accounts/cost-center');
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: 3,
                    width: 16,
                  }}
                >
                  {bull}
                </ListItemIcon>
                <ListItemText primary="Cost Center" />
              </ListItemButton>
            </PermissionsGate>

            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'Dimensions' && moduleName === 'Account'}
              onClick={() => {
                setModuleName('Account');
                setSubModuleName('Dimensions');
                navigate('/accounts/dimentions');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: 3,
                  width: 16,
                }}
              >
                {bull}
              </ListItemIcon>
              <ListItemText primary="Dimensions" />
            </ListItemButton>

            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'journal-entry' && moduleName === 'Account'}
              onClick={() => {
                setModuleName('Account');
                setSubModuleName('journal-entry');
                navigate('/accounts/journal-entry');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: 3,
                  width: 16,
                }}
              >
                {bull}
              </ListItemIcon>
              <ListItemText primary="Journal Entry" />
            </ListItemButton>
          </List>
        </Collapse>
      ) : (
        <DropDown ddlist={linkList} ddWidth="9rem" control={showDropDown} setcontrol={setShowDropDown} />
      )}
    </>
  );
};

export default AccountCollapse;

const linkList = [
  {
    id: 0,
    title: 'Chart Of Account',
    to: '/accounts',
  },
  {
    id: 1,
    title: 'Cost Center',
    to: '/accounts/cost-center',
  },
  {
    id: 2,
    title: 'dimentions',
    to: '/accounts/dimentions',
  },
  {
    id: 2,
    title: 'Journal Entry',
    to: '/accounts/journal-entry',
  },
];
