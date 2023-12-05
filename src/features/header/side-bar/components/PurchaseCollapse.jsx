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
import { Icon } from '@iconify/react';
import addShoppingCartOutlineRounded from '@iconify/icons-material-symbols/add-shopping-cart-outline-rounded';
import { t } from 'i18next';
import { bull } from 'src/services/shared/sharedStyle';

const PurchaseCollapse = ({ drawerOpen, moduleName, setModuleName }) => {
  const navigate = useNavigate();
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
      <Tooltip placement="right" title={drawerOpen ? '' : 'Purchases'}>
        <ListItemButton
          selected={moduleName === 'Purchases'}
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
            <Icon icon={addShoppingCartOutlineRounded} width={24} height={24} />
            {/* <Avatar src="/assets/icons/navbar/ic_purchases.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
          </ListItemIcon>
          <ListItemText primary={t("purchases")} />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </Tooltip>
      {drawerOpen ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'vendors' && moduleName === 'Purchases'}
              onClick={() => {
                setSubModuleName('vendors');
                setModuleName('Purchases');
                navigate('/vendors');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  width: 16,
                }}
              >
                {bull}
                {/* <Avatar src="/assets/icons/navbar/ic_vendors.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
              </ListItemIcon>
              <ListItemText primary="Vendors" />
            </ListItemButton>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'purchase_orders' && moduleName === 'Purchases'}
              onClick={() => {
                setSubModuleName('purchase_orders');
                setModuleName('Purchases');
                navigate('/purchase-orders/0');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  width: 16,
                }}
              >
                {bull}
                {/* <Avatar
                  src="/assets/icons/navbar/ic_purchase_orders.svg"
                  sx={{ width: 1, height: 1, borderRadius: '0' }}
                /> */}
              </ListItemIcon>
              <ListItemText primary="Purchase orders" />
            </ListItemButton>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'bills' && moduleName === 'Purchases'}
              onClick={() => {
                setSubModuleName('bills');
                setModuleName('Purchases');
                navigate('/purchase-orders');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  width: 16,
                }}
              >
                {bull}
                {/* <Avatar src="/assets/icons/navbar/ic_bills.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
              </ListItemIcon>
              <ListItemText primary="Bills" />
            </ListItemButton>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'vendor_payments' && moduleName === 'Purchases'}
              onClick={() => {
                setSubModuleName('vendor_payments');
                setModuleName('Purchases');
                navigate('/purchase-orders');
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  width: 16,
                }}
              >
                {bull}
                {/* <Avatar
                  src="/assets/icons/navbar/ic_vendor_payments.svg"
                  sx={{ width: 1, height: 1, borderRadius: '0' }}
                /> */}
              </ListItemIcon>
              <ListItemText primary="Vendor Payments" />
            </ListItemButton>
          </List>
        </Collapse>
      ) : (
        <DropDown ddlist={linkList} ddWidth="10rem" control={showDropDown} setcontrol={setShowDropDown} />
      )}
    </>
  );
};

export default PurchaseCollapse;

const linkList = [
  {
    id: 0,
    title: 'Vendors',
    to: '/vendors',
  },
  {
    id: 1,
    title: 'Purchase orders',
    to: '/purchase-orders',
  },
  {
    id: 2,
    title: 'Bills',
    to: '/purchase-orders',
  },
  {
    id: 3,
    title: 'Vendor payments',
    to: '/purchase-orders',
  },
];
