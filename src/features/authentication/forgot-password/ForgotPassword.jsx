import React from 'react';
import { Box, Container, Grid, Typography, TextField, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { SendEmailCode } from '../config/AuthApi';
import { FormRightImage } from '../styles';
import { getSideImage } from '../utils';
import AdminAuthLayout from '../AdminAuthLayout';
import Page from 'src/components/Page';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      email: '',
    },
    mode: 'onChange',
  });

  const onSubmit = async (data) => {
    try {
      const response = await dispatch(SendEmailCode(data.email)).unwrap();
      if (response?.data?.success) {
        navigate(`/auth/verify-otp/${data.email}`);
      }
    } catch (error) {
      console.error('Error sending email code:', error);
    }
  };

  return (
    <Page title="Tabebek | Forgot Password">
      <AdminAuthLayout />
      <Grid container sx={{ height: '100vh' }}>
        <Grid item xs={12} md={6}>
          <Container>
            <Box
              sx={{
                maxWidth: 480,
                mx: 'auto',
                display: 'flex',
                minHeight: '100vh',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <Typography variant="h3" gutterBottom>
                  {t("Forgot Password?")}
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                  {t("Please enter your email address to receive a verification code.")}
                </Typography>

                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    size="small"
                    focused
                    label={t("Email")}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    error={Boolean(errors.email)}
                    helperText={errors?.email?.message}
                    sx={{
                      input: {
                        fontWeight: 400,
                        fontSize: 16
                      }
                    }}
                  />

                  <LoadingButton
                    fullWidth
                    size="large"
                    type="submit"
                    variant="contained"
                    loading={isSubmitting}
                  >
                    {t("Send Verification Code")}
                  </LoadingButton>
                </Stack>
              </Box>
            </Box>
          </Container>
        </Grid>
        <FormRightImage
          item
          xs={false}
          sm={false}
          md={6}
          bgimg={getSideImage()?.imgSource}
        />
      </Grid>
    </Page>
  );
};

export default ForgotPassword;
