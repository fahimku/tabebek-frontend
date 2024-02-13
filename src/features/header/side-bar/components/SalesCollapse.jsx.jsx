import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { Tooltip } from '@mui/material';
import DropDown from '../../../../components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { t } from 'i18next';
import { bull } from 'src/services/shared/sharedStyle';
import { icon } from '../SideDrawer';
import { Box } from '@mui/system';

const SalesCollapse = ({ drawerOpen, moduleName, setModuleName }) => {
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;

  const [open, setOpen] = React.useState(false);
  const [showDropDown, setShowDropDown] = React.useState(null);
  const [subModuleName, setSubModuleName] = React.useState('');

  const handleClick = (e) => {
    // setModuleName('Sales');
    if (drawerOpen) {
      setOpen(!open);
    } else {
      setShowDropDown(e.currentTarget);
    }
  };

  return (
    <>
      <Tooltip placement="right" title={drawerOpen ? '' : 'Sales'}>
        <ListItemButton
          selected={
            moduleName === 'Sales'
            // subModuleName === 'customers' ||
            // subModuleName === 'qutations' ||
            // subModuleName === 'invoices' ||
            // subModuleName === 'customer_receipts'
          }
          onClick={handleClick}
          sx={{
            minHeight: 48,
            px: 2.5,
            borderRadius: 0.75,
            typography: 'body2',
            textTransform: 'capitalize',
            color: 'text.secondary',
            fontWeight: 'fontWeightMedium',
            ...(moduleName === 'Sales' && {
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
            {icon('ic_sale')}
          </Box>
          {drawerOpen && (
            <>
              <ListItemText primary={t('sales')} />
              {open ? <ExpandLess /> : <ExpandMore />}
            </>
          )}
        </ListItemButton>
      </Tooltip>
      {drawerOpen ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <PermissionsGate access={customers?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'customers' && moduleName === 'Sales'}
                onClick={() => {
                  setModuleName('Sales');
                  setSubModuleName('customers');
                  navigate('/customers');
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
                  {/* <Avatar src="/assets/icons/navbar/ic_customers.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
                </ListItemIcon>
                <ListItemText
                  primary="Customers"
                  sx={{
                    color: 'text.secondary',
                    opacity: open ? 1 : 0,
                  }}
                />
              </ListItemButton>
            </PermissionsGate>
            {/* <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'qutations' && moduleName === 'Sales'}
              onClick={() => {
                setModuleName('Sales');
                setSubModuleName('qutations');
                navigate("/qutations");
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: 3,
                  width: 16,
                }}
              >
              {
                bull
              }
                <Avatar src="/assets/icons/navbar/ic_quatations.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} />
              </ListItemIcon>
              <ListItemText primary="Qutations" />
            </ListItemButton>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'invoices' && moduleName === 'Sales'}
              onClick={() => {
                setModuleName('Sales');
                setSubModuleName('invoices');
                navigate('/invoices');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: 3,
                  width: 16,
                }}
              >
                <Avatar src="/assets/icons/navbar/ic_invoices.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} />
              </ListItemIcon>
              <ListItemText primary="Invoices" />
            </ListItemButton>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'customer_receipts' && moduleName === 'Sales'}
              onClick={() => {
                setModuleName('Sales');
                setSubModuleName('customer_receipts');
                navigate("/customer-receipts");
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
                  src="/assets/icons/navbar/ic_customer_receipts.svg"
                  sx={{ width: 1, height: 1, borderRadius: '0' }}
                />
              </ListItemIcon>
              <ListItemText primary="Customer Receipts" />
            </ListItemButton> */}
          </List>
        </Collapse>
      ) : (
        <DropDown ddlist={linkList} ddWidth="10rem" control={showDropDown} setcontrol={setShowDropDown} />
      )}
    </>
  );
};

export default SalesCollapse;

const linkList = [
  {
    id: 0,
    title: 'Customers',
    to: '/customers',
  },
  // {
  //   id: 1,
  //   title: 'qutations',
  //   to: '/customers',
  // },
  // {
  //   id: 2,
  //   title: 'invoices',
  //   to: '/customers',
  // },
  // {
  //   id: 3,
  //   title: 'customer receipts',
  //   to: 'customers',
  // },
];
