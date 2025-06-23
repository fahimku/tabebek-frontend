import { Box, Divider, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, redirect, useNavigate } from 'react-router-dom';
import { profilebg } from '../../../constants/images';
import { handleFireBaseDeviceKey, SignOut } from '../../authentication/config/AuthSlice';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';
import { ProfileBadge, ProfileBg, ProfileHead, ProfileImg, ProfileMenu, EditIcon, ProfileBody } from '../styles';
import { t } from 'i18next';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import { ChangeBusinessUnit, GetLogedinBusinessUnits } from '../config/HeaderApi';
import { handleSelectedBU } from '../../business-unit/Users/config/UsersSlice';
import { LogoutUser } from '../../authentication/config/AuthApi';
// import persistStore from "redux-persist/es/persistStore";
import ChangePasswordModal from '../utils/ChangePasswordModal';
import { useRef } from 'react';
// import store from "../../../services/store";
// import { resetState } from "../config/HeaderSlice";

const ProfileDropDown = ({ control, setcontrol }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const featchRef = useRef();
  const { selectedBusinessUnit, buSearch } = useSelector((state) => state.UsersSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  // console.log(logedinBusinessunitList);
  const [show, setShow] = useState(false);

  // useEffect(() => {
  //   if (featchRef.current) return;
  //   featchRef.current = true;
  //   if (userData?.id && logedinBusinessunitList?.length === 0) {
  //     dispatch(GetLogedinBusinessUnits(userData?.id));
  //   }
  // }, []);

  // useEffect(() => {
  //   const list = store.getState().HeaderSlice.logedinBusinessunitList;
  //   const intervalId = setInterval(() => {
  //     if (list?.length === 0) {
  //       console.log("asdfsadfsadfa");
  //       window.location.reload();
  //     }
  //   }, 1000000);
  //   return () => clearInterval(intervalId);
  // }, []);

  useEffect(() => {
    dispatch(
      handleSelectedBU({
        check: 'search',
        value: selectedBusinessUnit?.name,
      })
    );
  }, []);

  const handleBUChange = (newValue) => {
    dispatch(ChangeBusinessUnit(newValue?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/dashboard');
          window.location.reload();
          // dispatch(ResetState());
        }
      });
  };

  const handleSignOut = () => {
    dispatch(LogoutUser())
      .unwrap()
      .then(({ data }) => {
        // persistStore.flush();
        sessionStorage.clear();
        localStorage.clear();
        window.location.reload();
        navigate('/auth/sign-in');
        dispatch(SignOut());
        dispatch(handleFireBaseDeviceKey(''));
      });
  };

  return (
    <>
      {control && (
        <ProfileMenu
          anchorEl={control}
          padding="0"
          keepMounted
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          open={Boolean(control)}
          onClose={() => setcontrol(null)}
        >
          <ProfileHead>
            <ProfileBg src={profilebg} />
            <ProfileBadge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={
                <EditIcon>
                  <ModeEditIcon />
                </EditIcon>
              }
            >
              <ProfileImg />
            </ProfileBadge>
          </ProfileHead>
          <ProfileBody>
            <Typography>{userData?.name}</Typography>
            <Typography sx={{ fontSize: '14px' }}>{userData?.email}</Typography>
          </ProfileBody>
          <Box sx={{ width: '90%', margin: '1rem auto .5rem auto' }}>
            <MuiAutoComplete
              label={t('select_business_unit')}
              disableClearable={true}
              defaultValue={logedinBusinessunitList && logedinBusinessunitList[0] || []}
              inputValue={buSearch}
              onInputChange={(newValue) => {
                dispatch(
                  handleSelectedBU({
                    check: 'search',
                    value: newValue,
                  })
                );
              }}
              value={selectedBusinessUnit}
              changehandler={(newValue) => handleBUChange(newValue)}
              list={logedinBusinessunitList && logedinBusinessunitList || []}
              getOptionLabel={(option) => option.name || logedinBusinessunitList && logedinBusinessunitList[0]?.name}
              renderOption={(props, option, { selected }) => (
                <li
                  {...props}
                  style={{
                    display: 'flex',
                    backgroundColor: option?.status === 1 ? option?.color : '',
                    color: option?.status === 1 ? 'white' : option?.color,
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                    }}
                  >
                    {option?.name || logedinBusinessunitList && logedinBusinessunitList[0]?.name}
                  </span>
                  {option?.status === 1 ? (
                    <FiberManualRecordIcon
                      sx={{
                        fill: option?.status === 1 ? 'white' : option?.color,
                        fontSize: '14px',
                      }}
                    />
                  ) : (
                    ''
                  )}
                </li>
              )}
            ></MuiAutoComplete>
          </Box>
          <MenuItem component={Link} to="/profile" onClick={() => setcontrol(null)}>
            <AccountCircleIcon />
            <Typography>{t('profile')}</Typography>
          </MenuItem>
          <Divider sx={{ margin: '0 !important' }} />
          <MenuItem component={Link} to="#" onClick={() => setcontrol(null)}>
            <AutoStoriesOutlinedIcon />
            <Typography>{t('user_manual')}</Typography>
          </MenuItem>
          <Divider sx={{ margin: '0 !important' }} />
          <MenuItem component={Link} to="#" onClick={() => setShow(true)}>
            <ChangeCircleIcon />
            <Typography>{t('change_password')}</Typography>
          </MenuItem>
          <Divider sx={{ margin: '0 !important' }} />
          <MenuItem
            onClick={() => {
              handleSignOut();
              setcontrol(null);
            }}
          >
            <ExitToAppIcon />
            <Typography>{t('logout')}</Typography>
          </MenuItem>
        </ProfileMenu>
      )}
      {show && <ChangePasswordModal open={show} close={() => setShow(false)} />}
    </>
  );
};

export default ProfileDropDown;

{
  /* <Typography
        sx={{
          fontSize: "10px",
          color: (t) => t.palette.grey.light,
          marginTop: ".3rem",
          marginBottom: ".3rem",
          textAlign: "right",
          textDecoration: "underline",
        }}
      >
        Need Help?
        {t("note_select_branches")}
      </Typography> */
}

{
  /* <MuiSelect
label={t("select business unit")}
defaultValue={selectedBusinessUnit || logedinBusinessunitList[0]?.id}
value={selectedBusinessUnit || logedinBusinessunitList[0]?.id}
changeHandler={(newValue) => {
  dispatch(handleSelectedBU(newValue));
  dispatch(ChangeBusinessUnit(newValue?.id));
  navigate("/dashboard");
}}
>
{logedinBusinessunitList.map((item) => (
  <MenuItem
    sx={{
      justifyContent: "center",
    }}
    value={item?.id}
  >
    {item.name}
  </MenuItem>
))}
</MuiSelect> */
}
