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
import inventoryIcon from '@iconify/icons-material-symbols/inventory';
import { t } from 'i18next';
import { bull } from 'src/services/shared/sharedStyle';

const InventoryCollapse = ({ drawerOpen, moduleName, setModuleName }) => {
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services } = roleHasPermissionList;

  const [open, setOpen] = React.useState(false);
  const [showDropDown, setShowDropDown] = React.useState(null);
  const [subModuleName, setSubModuleName] = React.useState('');

  const handleClick = (e) => {
    // setModuleName('Inventory');
    if (drawerOpen) {
      setOpen(!open);
    } else {
      setShowDropDown(e.currentTarget);
    }
  };

  return (
    <>
      <Tooltip placement="right" title={drawerOpen ? '' : 'Inventory'}>
        <ListItemButton
          selected={moduleName === 'Inventory' && (subModuleName === 'products' || subModuleName === 'services')}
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
            <Icon icon={inventoryIcon} width={24} height={24} />
          </ListItemIcon>
          <ListItemText primary={t('inventory')} />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </Tooltip>
      {drawerOpen ? (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{ pl: 5 }}
              selected={subModuleName === 'products' && moduleName === 'Inventory'}
              onClick={() => {
                setModuleName('Inventory');
                setSubModuleName('products');
                navigate('/products');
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
                {/* <Avatar src="/assets/icons/navbar/ic_products.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
              </ListItemIcon>
              <ListItemText primary="Products" />
            </ListItemButton>

            <PermissionsGate access={services?.view}>
              <ListItemButton
                sx={{ pl: 5 }}
                selected={subModuleName === 'services' && moduleName === 'Inventory'}
                onClick={() => {
                  setModuleName('Inventory');
                  setSubModuleName('services');
                  navigate('/services');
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
                  {/* <Avatar src="/assets/icons/navbar/ic_services.svg" sx={{ width: 1, height: 1, borderRadius: '0' }} /> */}
                </ListItemIcon>
                <ListItemText primary="Services" />
              </ListItemButton>
            </PermissionsGate>
          </List>
        </Collapse>
      ) : (
        <DropDown ddlist={linkList} ddWidth="8rem" control={showDropDown} setcontrol={setShowDropDown} />
      )}
    </>
  );
};

export default InventoryCollapse;

const linkList = [
  // {
  //   id: 0,
  //   title: 'Products',
  //   to: '/products',
  // },
  {
    id: 1,
    title: 'services',
    to: '/services',
  },
];
