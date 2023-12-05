import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import ProfileDropDown from './components/ProfileDropDown';
import MuiMobileView from './components/MuiMobileView';
import MuiDesktopView from './components/MuiDesktopView';
import { orgLogo } from '../../constants/icons';
import { HeadWrapper, NavBar } from './styles';
import LanguageConverter from './components/LanguageConverter';
import { useDispatch, useSelector } from 'react-redux';
import { GetLogedinBusinessUnits } from './config/HeaderApi';
import { useRef } from 'react';

const Header = () => {
  const dispatch = useDispatch();
  const featchRef = useRef();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const [anchorElUser, setAnchorElUser] = useState(null);

  useEffect(() => {
    if (featchRef.current) return;
    featchRef.current = true;
    // console.log(logedinBusinessunitList)
    if (userData?.id && logedinBusinessunitList?.length === 0) {
      dispatch(GetLogedinBusinessUnits(userData?.id));
    }
  }, []);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  return (
    <HeadWrapper position="sticky">
      <NavBar>
        <img
          src={orgLogo}
          style={{
            display: { xs: 'none', md: 'flex' },
            marginRight: '1rem',
            width: '5rem',
            height: '100%',
          }}
        />
        <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
          <MuiMobileView />
        </Box>

        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
          <MuiDesktopView />
        </Box>

        <Box sx={{ flexGrow: 0 }}>
          <LanguageConverter />
        </Box>

        <Box sx={{ flexGrow: 0 }}>
          <Tooltip title="Open settings">
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
            </IconButton>
          </Tooltip>
          <ProfileDropDown control={anchorElUser} setcontrol={setAnchorElUser} />
        </Box>
      </NavBar>
    </HeadWrapper>
  );
};

export default Header;
