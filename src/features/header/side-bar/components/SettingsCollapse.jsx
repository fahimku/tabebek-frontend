import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { Avatar, Box, Tooltip } from '@mui/material';
import DropDown from '../../../../components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { Icon } from '@iconify/react';
import ruleSettingsRounded from '@iconify/icons-material-symbols/rule-settings-rounded';
import { t } from 'i18next';
import { bull } from 'src/services/shared/sharedStyle';
import { icon } from '../SideDrawer';

const SettingsCollapse = ({ drawerOpen, moduleName, setModuleName }) => {
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { organization, business_unit, users, taxes, payment_terms, reminder_profile } = roleHasPermissionList;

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
    {
      id: 2,
      title: 'Users',
      to: '/users',
    },
    {
      id: 3,
      title: 'Taxes',
      to: '/tax',
    },
    {
      id: 4,
      title: 'Payments',
      to: '/payment-terms',
    },
    {
      id: 5,
      title: 'Reminder Profile',
      to: '/reminder-profile',
    },
  ];

  return (
    <>
      <Tooltip placement="right" title={drawerOpen ? '' : 'Settings'}>
        <ListItemButton
          selected={moduleName === 'Setting'}
          onClick={handleClick}
          sx={{
            minHeight: 48,
            px: 2.5,
            borderRadius: 0.75,
            typography: 'body2',
            color: 'text.secondary',
            textTransform: 'capitalize',
            fontWeight: 'fontWeightMedium',
            ...(moduleName === 'Setting' && {
              color: 'primary.main',
              fontWeight: 'fontWeightBold',
              bgcolor: (theme) => theme.palette.primary.light,
              '&:hover': {
                color: (theme) => theme.palette.primary.light,
              },
            }),
          }}
        >
          <Box
            component="span"
            sx={{
              width: 24,
              height: 24,
              mr: 3,
              color: 'primary.main',
              ...(!drawerOpen && {
                mr: 'auto',
              }),
            }}
          >
            {icon('ic_business_unit')}
          </Box>
          {drawerOpen && (
            <>
              <ListItemText primary={t('settings')} />
              {open ? <ExpandLess /> : <ExpandMore />}
            </>
          )}
        </ListItemButton>
      </Tooltip>
      {drawerOpen ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <PermissionsGate access={organization?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'organization' && moduleName === 'Setting'}
                onClick={() => {
                  setSubModuleName('organization');
                  setModuleName('Setting');
                  navigate('/company');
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
                  {/* <Avatar
                    src="/assets/icons/navbar/ic_organization.svg"
                    sx={{ width: 1, height: 1, borderRadius: '0' }}
                  /> */}
                </ListItemIcon>
                <ListItemText primary="Organization" />
              </ListItemButton>
            </PermissionsGate>
            <PermissionsGate access={business_unit?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'business_unit' && moduleName === 'Setting'}
                onClick={() => {
                  setSubModuleName('business_unit');
                  setModuleName('Setting');
                  navigate('/business-unit');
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
                  {/* <Avatar
                    src="/assets/icons/navbar/ic_business_unit.svg"
                    sx={{ width: 1, height: 1, borderRadius: '0' }}
                  /> */}
                </ListItemIcon>
                <ListItemText primary="Business units" />
              </ListItemButton>
            </PermissionsGate>
            <PermissionsGate access={users?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'users' && moduleName === 'Setting'}
                onClick={() => {
                  setSubModuleName('users');
                  setModuleName('Setting');
                  navigate('/users');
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
                  {/* <Avatar src="/assets/icons/navbar/ic_users.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
                </ListItemIcon>
                <ListItemText primary="Users" />
              </ListItemButton>
            </PermissionsGate>
            <PermissionsGate access={taxes?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'taxes' && moduleName === 'Setting'}
                onClick={() => {
                  setSubModuleName('taxes');
                  setModuleName('Setting');
                  navigate('/tax');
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
                  {/* <Avatar src="/assets/icons/navbar/ic_taxes.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
                </ListItemIcon>
                <ListItemText primary="Taxes" />
              </ListItemButton>
            </PermissionsGate>
            <PermissionsGate access={payment_terms?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'payments' && moduleName === 'Setting'}
                onClick={() => {
                  setSubModuleName('payments');
                  setModuleName('Setting');
                  navigate('/payment-terms');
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
                  {/* <Avatar
                    src="/assets/icons/navbar/ic_vendor_payments.svg"
                    sx={{ width: 1, height: 1, borderRadius: '0' }}
                  /> */}
                </ListItemIcon>
                <ListItemText primary="Payments" />
              </ListItemButton>
            </PermissionsGate>
            <PermissionsGate access={reminder_profile?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'reminder_profile' && moduleName === 'Setting'}
                onClick={() => {
                  setSubModuleName('reminder_profile');
                  setModuleName('Setting');
                  navigate('/reminder-profile');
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
                  {/* <Avatar
                    src="/assets/icons/navbar/ic_reminder_profile.svg"
                    sx={{ width: 1, height: 1, borderRadius: '0' }}
                  /> */}
                </ListItemIcon>
                <ListItemText primary="Reminder profile" />
              </ListItemButton>
            </PermissionsGate>
          </List>
        </Collapse>
      ) : (
        <DropDown ddlist={linkList} ddWidth="10rem" control={showDropDown} setcontrol={setShowDropDown} />
      )}
    </>
  );
};

export default SettingsCollapse;
