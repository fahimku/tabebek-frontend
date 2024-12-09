import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { RoleHasPermission, UserSessionSign } from '../config/AuthApi';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { handleNotifications } from 'src/features/header/config/HeaderSlice';
import { GetLogedinBusinessUnits } from 'src/features/header/config/HeaderApi';
import { handleSelectedBU } from 'src/features/business-unit/Users/config/UsersSlice';
import { useSelector } from 'react-redux';

const SessionOutModal = ({ children, open, close, loginObj, reset }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { deviceKey } = useSelector((state) => state.AuthSlice);
  console.log({ loginObj });

  let accessToken = [];
  let permissions = [];

  const handleSessionLogin = () => {
    loginObj.login_type = 'web' || '';
    loginObj.device_key = deviceKey || '';
    dispatch(UserSessionSign(loginObj))
      .unwrap()
      .then(({ data }) => {
        accessToken = data?.data?.accessToken;
        if (data?.success) {
          navigate('/dashboard');
          dispatch(
            handleNotifications({
              check: 'N_COUNT',
              count: data?.data?.notification_count || 0,
            })
          );
          dispatch(GetLogedinBusinessUnits(data?.data?.id))
            .unwrap()
            .then(({ data: { data } }) => {
              dispatch(
                handleSelectedBU({
                  check: 'search',
                  value: data[0]?.name,
                })
              );
              dispatch(RoleHasPermission())
                .unwrap()
                .then(({ data: { data } }) => {
                  permissions = data;
                  // setAuth({permissions, accessToken});
                  reset();
                });
            });
        }
      });
  };
  return (
    <>
      <MuiDialog open={open} title="" size="xs">
        <Grid container>
          {children}
          <Grid item xs={12}>
            <Typography
              sx={{
                color: 'red',
                fontWeight: '500',
                textAlign: 'center',
                marginBottom: '3rem',
              }}
            >
              You Already Logged-in another system, Do you want to continue here?
            </Typography>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <MuiSubmitBtn text="No" height="30px" width="" onClick={() => close()} />
            <MuiSubmitBtn text="Yes" height="30px" width="" onClick={() => handleSessionLogin()} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default SessionOutModal;
