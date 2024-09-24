import * as Yup from 'yup';
import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { Link as RouterLink } from 'react-router-dom';
import { Icon } from '@iconify/react';
import eyeFill from '@iconify/icons-eva/eye-fill';

import eyeOffFill from '@iconify/icons-eva/eye-off-fill';
// material
import { Link, Stack, Alert, Checkbox, TextField, IconButton, InputAdornment, FormControlLabel } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
// routes
import { PATIENT_PATH_AUTH } from 'src/routes/paths';

import { useFormik } from 'formik';

import { useDispatch } from 'react-redux';
import { PatientLogin } from '../../config/PatientAuthApi';
import { t } from 'i18next';

// ----------------------------------------------------------------------

export default function LoginForm({ formik }) {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();

  const { errors, touched, values, isSubmitting, handleSubmit, getFieldProps } = formik;

  const handleShowPassword = () => {
    setShowPassword((show) => !show);
  };

  return (
    <form autoComplete="off" noValidate onSubmit={handleSubmit}>
      <Stack spacing={3}>
        <TextField
          sx={{ m: 0 }}
          focused
          size="small"
          fullWidth
          autoComplete="username"
          type="email"
          label={t('email_gov_id')}
          {...getFieldProps('emailOrGovId')}
          error={Boolean(touched.emailOrGovId && errors.emailOrGovId)}
          helperText={touched.emailOrGovId && errors.emailOrGovId}
        />

        <TextField
          fullWidth
          sx={{ m: 0 }}
          autoComplete="current-password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          focused
          size="small"
          {...getFieldProps('password')}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleShowPassword} edge="end">
                  <Icon icon={showPassword ? eyeFill : eyeOffFill} />
                </IconButton>
              </InputAdornment>
            ),
          }}
          error={Boolean(touched.password && errors.password)}
          helperText={touched.password && errors.password}
        />
      </Stack>

      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ my: 2 }}>
        <FormControlLabel
          control={<Checkbox {...getFieldProps('remember')} checked={values.remember} />}
          label="Remember me"
        />

        <Link component={RouterLink} variant="subtitle2" to={PATIENT_PATH_AUTH.resetPassword}>
          Forgot password?
        </Link>
      </Stack>

      <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting}>
        Login
      </LoadingButton>
    </form>
  );
}
