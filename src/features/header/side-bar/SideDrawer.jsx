import * as React from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Avatar, Divider, Stack, SvgIcon, Tooltip } from '@mui/material';
import { sb_patient_icon, logoFirstLatter, orgLogo, sb_billing_icon } from '../../../constants/icons';
// import InventoryCollapse from './components/InventoryCollapse';
import SalesCollapse from './components/SalesCollapse.jsx';
// import PurchaseCollapse from './components/PurchaseCollapse';
import SettingsCollapse from './components/SettingsCollapse';
// import { Search } from './TopBar';
import ProfileDropDown from '../components/ProfileDropDown';
import { useLocation, useNavigate } from 'react-router-dom';
// import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import { urlList } from '../../../constants/static';
import LanguagePopover from './LanguagePopover';
import NotificationsPopover from './NotificationsPopover';
import { alpha } from '@material-ui/core';
import i18next, { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
// import { GetLogedinBusinessUnits } from '../config/HeaderApi';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
// import match from 'autosuggest-highlight/match';
// import parse from 'autosuggest-highlight/parse';
// import OpenInFullIcon from '@mui/icons-material/OpenInFull';
// import IntegrationsCollapse from './components/IntegrationsCollapse';
import { Icon } from '@iconify/react';
import dashboardOutlined from '@iconify/icons-ant-design/dashboard-outlined';
import scheduleOutlined from '@iconify/icons-ant-design/schedule-outlined';
import accountBalanceOutline from '@iconify/icons-material-symbols/account-balance-outline';
import approvalDelegationOutline from '@iconify/icons-material-symbols/approval-delegation-outline';
import clinicalNotesOutline from '@iconify/icons-material-symbols/clinical-notes-outline';
import stethoscopeOutline from '@iconify/icons-material-symbols/stethoscope-outline';
import policyOutline from '@iconify/icons-material-symbols/policy-outline';
import reportOutline from '@iconify/icons-material-symbols/report-outline';
import formsAddOnRounded from '@iconify/icons-material-symbols/forms-add-on-rounded';
import displaySettingsOutline from '@iconify/icons-material-symbols/display-settings-outline';
// import AccountCollapse from './components/AccountCollapse';
import inventoryIcon from '@iconify/icons-material-symbols/inventory';
import { RouterLink } from 'src/routes/components';
import SvgColor from 'src/components/ui/svg-color';

export const drawerWidth = 220;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflow: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  // boxShadow: "76px 0px 8px -4px #c9c9c9!important",
  boxShadow: 'none !important',
  borderBottom: '1px solid #dedede !important',
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme),
  }),
  '& .MuiListItemButton-root': {
    minHeight: '40px',
    paddingTop: '6px',
    paddingBottom: '6px',
  },
}));

export default function MiniDrawer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const featchRef = useRef();
  const location = useLocation();
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const pathname = location.pathname.split('/')[1];
  const {
    organization,
    business_unit,
    users,
    taxes,
    payment_terms,
    reminder_profile,
    billings,
    approvals,
    inventory,
    insurance,
    patient,
    appointment,
    reports,
    sales,
    forms_module,
    clinical_module,
  } = roleHasPermissionList;
  // console.log(pathname);

  const [moduleName, setModuleName] = React.useState(pathname);
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [search, setSearch] = React.useState('');
  const [inputSearch, setInputSearch] = React.useState('');
  const [searchList, setSearchList] = React.useState(urlList);
  // const [check, setCheck] = React.useState(false);

  useEffect(() => {
    // console.log(inputSearch);
    if (inputSearch === '') {
      setSearchList(urlList);
    }
  }, [inputSearch]);

  useEffect(() => {
    // if (moduleName === undefined) {
    setModuleName(pathname);
    // }
    // if (featchRef.current) return;
    // featchRef.current = true;
    // if (userData?.id && logedinBusinessunitList?.length === 0) {
    //   dispatch(GetLogedinBusinessUnits(userData?.id));
    // }
  }, []);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  // const EnterFullScreen = () => {
  //   document.getElementById('root').style.backgroundColor = '#fff';
  //   if (!check) {
  //     document.getElementById('root').requestFullscreen();
  //   } else {
  //     document.exitFullscreen();
  //   }
  // };

  const icon = (name) => <SvgColor src={`/assets/icons/sidebar/${name}.svg`} sx={{ width: 1, height: 1 }} />;

  const MenuList = [
    {
      name: t('dashboard'),
      to: '/dashboard',
      icon: icon('ic_apt'),
      role: true,
    },
    {
      name: t('patients'),
      to: '/patient',
      icon: icon('ic_patient'),
      role: patient?.view,
    },
    {
      name: t('appointments'),
      to: '/appointment',
      icon: icon('ic_apt'),
      role: appointment?.view,
    },
    {
      name: t('billings'),
      to: '/billings/0',
      icon: icon('ic_billing'),
      role: billings?.view,
    },
    // {
    //   name: t('approval'),
    //   to: '/approvals',
    //   icon: approvalDelegationOutline,
    //   role: approvals?.view,
    // },
    {
      name: t('clinical'),
      to: '/clinical',
      icon: icon('patient_icon'),
      role: clinical_module?.view,
    },
    // {
    //   name: t('insurance'),
    //   to: '/insurance',
    //   icon: policyOutline,
    //   role: insurance?.view,
    // },
    // {
    //   name: t('Gen. Settings'),
    //   to: '/tabebek-settings',
    //   icon: displaySettingsOutline,
    //   role: insurance?.view,
    // },
    {
      name: t('Accounts'),
      to: '/accounts',
      icon: icon('patient_icon'),
      role: inventory?.view,
    },
    {
      name: t('Inventory'),
      to: '/services',
      icon: icon('patient_icon'),
      role: inventory?.view,
    },
  ];
  return (
    <>
      <AppBar position="fixed" open={open}>
        <Toolbar
          sx={{
            background: '#fcfcff !important',
            color: '#000',
          }}
        >
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              position: 'relative',
              marginRight: 5,
              padding: '0',
              ...(open && { display: 'none' }),
              ':hover': {
                backgroundColor: 'transparent',
              },
            }}
          >
            <img
              src={logoFirstLatter}
              style={{
                // width: '14px',
                height: '35px',
              }}
            />
            {i18next.dir() === 'rtl' ? (
              <ChevronRightIcon
                sx={{
                  position: 'absolute',
                  right: '-2rem',
                  fontSize: '1.6rem !important',
                  color: (t) => t.palette.gray.main,
                }}
              />
            ) : (
              <ChevronLeftIcon
                sx={{
                  position: 'absolute',
                  right: '-2rem',
                  fontSize: '1.6rem !important',
                  color: (t) => t.palette.gray.main,
                }}
              />
            )}
          </IconButton>
          {/* <Typography variant="h6" noWrap component="div">
            {moduleName}
          </Typography> */}

          {/* <Search>
            <MuiAutoComplete
              name="search_id"
              label=""
              placeholder="search here..."
              disableClearable={true}
              popupIcon=" "
              list={searchList}
              getOptionLabel={(option) => option?.title || ''}
              inputValue={inputSearch}
              onOpen={() => {
                setSearchList([]);
              }}
              onClose={() => {
                setSearchList([]);
              }}
              onInputChange={(newValue) => {
                setInputSearch(newValue);
                if (newValue?.length !== 0) {
                  var newArr = urlList?.filter((item) => {
                    if (item?.title?.toLowerCase().includes(newValue?.toLowerCase())) {
                      return item;
                    }
                  });
                  setSearchList(newArr);
                }
                //  else {
                //   setSearchList([]);
                // }
              }}
              value={search}
              changehandler={(newValue) => {
                setSearch(newValue?.title);
                if (newValue !== null) {
                  navigate(newValue?.to);
                } else {
                  navigate(pathname);
                }
              }}
              renderOption={(props, option, { inputValue }) => {
                const matches = match(option?.title, inputValue, { insideWords: true });
                const parts = parse(option?.title, matches);

                return (
                  <li {...props}>
                    <div>
                      {parts?.map((part, index) => (
                        <span
                          key={index}
                          style={{
                            fontWeight: part?.highlight ? 700 : 400,
                          }}
                        >
                          {part?.text}
                        </span>
                      ))}
                    </div>
                  </li>
                );
              }}
            />
          </Search> */}
          {/* <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ "aria-label": "search" }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            /> */}
          <Box sx={{ flexGrow: 1 }} />

          <Stack
            direction="row"
            alignItems="center"
            spacing={{
              xs: 0.5,
              sm: 1,
            }}
          >
            <LanguagePopover />
            {/* <IconButton
              onClick={() => {
                setCheck(!check);
                EnterFullScreen();
              }}
            >
              <OpenInFullIcon />
            </IconButton> */}
            <NotificationsPopover />
            <IconButton
              onClick={handleProfileMenuOpen}
              sx={{
                p: 0,
                ...(anchorEl && {
                  '&:before': {
                    zIndex: 1,
                    content: "''",
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    position: 'absolute',
                    bgcolor: (theme) => alpha(theme.palette.grey[900], 0.8),
                  },
                }),
              }}
            >
              <Avatar
                src="/assets/images/avatars/avatar_14.jpg"
                alt="photoURL"
                sx={{
                  width: '30px',
                  height: '30px',
                }}
              />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={open}>
        <DrawerHeader
          sx={{
            paddingLeft: '20px',
            paddingRight: '20px',
            position: 'sticky',
          }}
        >
          <img
            src={orgLogo}
            style={{
              width: '7rem',
            }}
          />
          <IconButton onClick={handleDrawerClose}>
            {i18next.dir() === 'rtl' ? (
              <ChevronLeftIcon
                sx={{
                  fontSize: '1.6rem !important',
                  color: (t) => t.palette.gray.main,
                }}
              />
            ) : (
              <ChevronRightIcon
                sx={{
                  fontSize: '1.6rem !important',
                  color: (t) => t.palette.gray.main,
                }}
              />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List
          sx={{
            overflowX: 'hidden',
            overflowY: 'auto',
          }}
        >
          {MenuList.map((item) => {
            const isSelected = moduleName.toLowerCase() === item?.name.toLowerCase();
            return (
              <>
                <ListItemButton
                  component={RouterLink}
                  href={item?.to}
                  onClick={() => {
                    setModuleName(item?.name);
                  }}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? 'initial' : 'center',
                    px: 2.5,
                    borderRadius: 0.75,
                    typography: 'body2',
                    color: 'text.secondary',
                    textTransform: 'capitalize',
                    fontWeight: 'fontWeightMedium',
                    ...(isSelected && {
                      color: 'primary.main',
                      fontWeight: 'fontWeightSemiBold',
                      // bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                      // '&:hover': {
                      //   bgcolor: (theme) => alpha(theme.palette.primary.main, 0.16),
                      // },
                    }),
                  }}
                >
                  <Box component="span" sx={{ width: 24, height: 24, mr: 2 }}>
                    {console.log(item.icon)}
                    {item.icon}
                  </Box>

                  <Box component="span">{item?.name} </Box>
                </ListItemButton>
                {/* <ListItem
                  key={item?.name}
                  disablePadding
                  sx={{ display: 'block' }}
                  onClick={() => {
                    navigate(item?.to);
                    setModuleName(item?.name);
                  }}
                >
                  <PermissionsGate access={item?.role}>
                    <Tooltip placement="right" title={open ? '' : item?.name} enterDelay={500} leaveDelay={200}>
                      <ListItemButton
                        sx={{
                          minHeight: 48,
                          justifyContent: open ? 'initial' : 'center',
                          px: 2.5,
                        }}
                        selected={isSelected}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 0,
                            mr: open ? 3 : 'auto',
                            width: 22,
                          }}
                        >
                          {item.icon}
                        </ListItemIcon>
                        <ListItemText primary={item?.name} sx={{ opacity: open ? 1 : 0 }} />
                      </ListItemButton>
                    </Tooltip>
                  </PermissionsGate>
                </ListItem> */}
              </>
            );
          })}
          {/* <PermissionsGate access={appointment?.view}>
            <ListItem disablePadding sx={{ display: 'block' }}>
              <PurchaseCollapse moduleName={moduleName} setModuleName={setModuleName} drawerOpen={open} />
            </ListItem>
          </PermissionsGate> */}

          {/* <PermissionsGate access={inventory?.view}>
            <ListItem disablePadding sx={{ display: 'block' }}>
              <AccountCollapse moduleName={moduleName} setModuleName={setModuleName} drawerOpen={open} />
            </ListItem>
          </PermissionsGate> */}

          {/* <PermissionsGate access={inventory?.view}>
            <ListItem disablePadding sx={{ display: 'block' }}>
              <InventoryCollapse moduleName={moduleName} setModuleName={setModuleName} drawerOpen={open} />
            </ListItem>
          </PermissionsGate> */}

          <PermissionsGate access={sales?.view}>
            <ListItem disablePadding sx={{ display: 'block' }}>
              <SalesCollapse moduleName={moduleName} setModuleName={setModuleName} drawerOpen={open} />
            </ListItem>
          </PermissionsGate>

          <PermissionsGate
            access={
              organization?.view ||
              business_unit?.view ||
              users?.view ||
              taxes?.view ||
              payment_terms?.view ||
              reminder_profile?.view
            }
          >
            <ListItem disablePadding sx={{ display: 'block' }}>
              <SettingsCollapse moduleName={moduleName} setModuleName={setModuleName} drawerOpen={open} />
            </ListItem>
          </PermissionsGate>

          {/* <ListItem disablePadding sx={{ display: 'block' }}>
            <IntegrationsCollapse moduleName={moduleName} setModuleName={setModuleName} drawerOpen={open} />
          </ListItem> */}

          <PermissionsGate access={reports?.view}>
            <ListItem
              disablePadding
              sx={{ display: 'block' }}
              onClick={() => {
                setModuleName('Reports');
                navigate('/reports');
              }}
            >
              <Tooltip placement="right" title={open ? '' : 'Reports'} enterDelay={500} leaveDelay={200}>
                <ListItemButton
                  selected={moduleName === 'Reports'}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? 'initial' : 'center',
                    px: 2.5,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : 'auto',
                      width: 22,
                    }}
                  >
                    <Icon icon={reportOutline} width={24} height={24} />
                  </ListItemIcon>
                  <ListItemText primary="Reports" sx={{ opacity: open ? 1 : 0 }} />
                </ListItemButton>
              </Tooltip>
            </ListItem>
          </PermissionsGate>

          <PermissionsGate access={forms_module?.view}>
            <ListItem
              disablePadding
              sx={{ display: 'block' }}
              onClick={() => {
                setModuleName('Forms');
                navigate('/forms');
              }}
            >
              <Tooltip placement="right" title={open ? '' : 'Forms'} enterDelay={500} leaveDelay={200}>
                <ListItemButton
                  selected={moduleName === 'Forms'}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? 'initial' : 'center',
                    px: 2.5,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : 'auto',
                      width: 22,
                    }}
                  >
                    <Icon icon={formsAddOnRounded} width={24} height={24} />
                  </ListItemIcon>
                  <ListItemText primary={t('forms')} sx={{ opacity: open ? 1 : 0 }} />
                </ListItemButton>
              </Tooltip>
            </ListItem>
          </PermissionsGate>
        </List>
      </Drawer>
      <ProfileDropDown control={anchorEl} setcontrol={setAnchorEl} />
    </>
  );
}

{
  /* <ListItem
disablePadding
sx={{ display: "block" }}
onClick={() => {
  navigate("/clinical");
  setModuleName("clinical");
}}
>
<Tooltip placement="right" title={open ? "" : "clinical"}>
  <ListItemButton
    selected={moduleName === "clinical"}
    sx={{
      minHeight: 48,
      justifyContent: open ? "initial" : "center",
      px: 2.5,
    }}
  >
    <ListItemIcon
      sx={{
        minWidth: 0,
        mr: open ? 3 : "auto",
        width: 22,
      }}
    >
      <Avatar
        src="/assets/icons/navbar/ic_clinical.svg"
        sx={{ width: 180px", height:1", borderRadius: "0" }}
      />
    </ListItemIcon>
    <ListItemText
      primary="clinical"
      sx={{ opacity: open ? 1 : 0 }}
    />
  </ListItemButton>
</Tooltip>
</ListItem> */
}
