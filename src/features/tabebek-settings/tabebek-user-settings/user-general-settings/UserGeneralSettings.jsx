import { Box, Grid, Typography,Autocomplete, TextField } from '@mui/material';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import {GetUserSettings, UpdateUserSettings } from '../config/TabebekUserSettingsApi';
import { toast } from 'react-toastify';

const UserGeneralSettings = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      password_expiry: "",
      password_expiry_notification: ""
    },
  });

  const fetchData = () => {
    dispatch(
      GetUserSettings({
        keyword: 'general_setting',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if(data?.success) {
        const newObj = data?.data?.value;
        setValue('password_expiry', newObj?.password_expiry || "");
        setValue('password_expiry_notification', newObj?.password_expiry_notification || "");
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchData();
  }, []);

  const handleGenSettings = (data) => {
      const expiry = parseInt(data?.password_expiry, 10);
      const notification = parseInt(data?.password_expiry_notification, 10);

      if (notification >= expiry) {
        toast.warn('Password Expiry Notification must be less than Days');
        return;
      }

      dispatch(
        UpdateUserSettings({
          keyword: 'general_setting',
          value: {
            password_expiry: expiry || "",
            password_expiry_notification: notification || "",
          },
        })
      );
  };
  
  return (
    <Grid container component="form" noValidate marginTop onSubmit={handleSubmit((data) => handleGenSettings(data))}>
      <Grid item xs={12} md={6} sx={{ mb: 2 }}>
        <Autocomplete
          freeSolo
          options={dayOptions.map(String)}
          onInputChange={(e, value) => setValue('password_expiry', value)}
          value={watch('password_expiry') || ""}
          renderInput={(params) => (
            <TextField {...params} label="Password Expiry(Days)" variant="outlined" fullWidth />
          )}
          size='small'
        />
      </Grid>
      <Grid item xs={12} md={6} sx={{ mb: 2 }}></Grid>

      <Grid item xs={12} md={6} sx={{ mb: 2 }}>
        <Autocomplete
          freeSolo
          options={notificationOptions.map(String)}
          onInputChange={(e, value) => setValue('password_expiry_notification', value)}
          value={watch('password_expiry_notification') || ""}
          renderInput={(params) => (
            <TextField {...params} label="Password Expiry Notification" variant="outlined" fullWidth />
          )}
          size='small'
        />
      </Grid>
      <Grid item xs={12} md={6} sx={{ mb: 2 }}></Grid>

      <Grid item xs={12} textAlign="right">
        <MuiSubmitBtn variant="contained" text={t('save')} />
      </Grid>
    </Grid>
  );
};

export default UserGeneralSettings;

const dayOptions = [15, 30, 45, 60];
const notificationOptions = [2, 4, 6, 8, 10];