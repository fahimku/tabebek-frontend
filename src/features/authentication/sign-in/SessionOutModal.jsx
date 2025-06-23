import {
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
  DialogContentText,
  Button,
  Divider,
  Typography,
} from '@mui/material';
import React from 'react';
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
        if (data?.data?.two_factor_status === 'Active') {
          navigate('/two-factor-auth');
        } else if (data?.success) {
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
                  value: data ? data[0]?.name : "",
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
      <Dialog open={open}>
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          Session Out
        </DialogTitle>
        <Divider />
        <DialogContent>
          <DialogContentText>
            <Typography sx={{ fontSize: 18, color: 'red', fontWeight: '500', marginBottom: '2rem' }}>
              You are already Logged-in to another device , Do you want to continue here?
            </Typography>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button type="button" variant="contained" color="primary" onClick={() => close()}>
            No
          </Button>
          <Button type="button" variant="contained" color="primary" onClick={() => handleSessionLogin()}>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
      {/* <MuiDialog open={open} title="" size="xs">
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
              You are already Logged-in to another device , Do you want to continue here?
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
      </MuiDialog> */}
    </>
  );
};

export default SessionOutModal;
