import React from 'react';
import { Box, Container, Grid, Typography, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { ResetPasswordApi } from '../config/AuthApi';
import { FormRightImage } from '../styles';
import { getSideImage } from '../utils';
import AdminAuthLayout from '../AdminAuthLayout';
import Page from 'src/components/Page';
import { PasswordInput, validatePassword, validateConfirmPassword } from '../../../components/shared/PasswordInput';
import { toast } from 'react-toastify';

const ResetPassword = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, setValue } = useForm({
    defaultValues: {
      new_password: '',
      c_password: '',
    },
    mode: 'onChange',
  });

  const password = watch('new_password');

  const handlePasswordChange = (e) => {
    setValue('new_password', e.target.value);
  };

  const handleConfirmPasswordChange = (e) => {
    setValue('c_password', e.target.value);
  };

  const onSubmit = async (data) => {
    if (data.new_password !== data.c_password) {
      return;
    }

    try {
      const response = await dispatch(ResetPasswordApi({
        email,
        password: data.new_password,
      })).unwrap();

      if (response?.data?.success) {
        toast.success(t("Password reset successfully"));
        navigate('/auth/sign-in');
      }
    } catch (error) {
      toast.error(t("Failed to reset password"));
    }
  };

  return (
    <Page title="Tabebek | Reset Password">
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
                <Typography variant="h4" gutterBottom>
                  {t("Password For your Account")}
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 4 }}>
                  {t("Enter your new password below.")}
                </Typography>

                <Stack spacing={3}>
                  <PasswordInput
                    name="new_password"
                    label={t("New Password")}
                    value={password}
                    onChange={handlePasswordChange}
                    error={Boolean(errors.new_password)}
                    helperText={errors.new_password?.message}
                    showStrengthIndicator
                    showConfirmPassword
                    confirmPasswordLabel={t("Confirm Password")}
                    confirmPasswordValue={watch('c_password')}
                    onConfirmPasswordChange={handleConfirmPasswordChange}
                    confirmPasswordError={Boolean(errors.c_password)}
                    confirmPasswordHelperText={errors.c_password?.message}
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
                    {t("Reset Password")}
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

export default ResetPassword;
