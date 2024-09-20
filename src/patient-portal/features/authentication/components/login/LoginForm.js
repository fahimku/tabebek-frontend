import * as Yup from 'yup';
import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { Link as RouterLink } from 'react-router-dom';
import { Icon } from '@iconify/react';
import eyeFill from '@iconify/icons-eva/eye-fill';
import closeFill from '@iconify/icons-eva/close-fill';
import eyeOffFill from '@iconify/icons-eva/eye-off-fill';
// material
import { Link, Stack, Alert, Checkbox, TextField, IconButton, InputAdornment, FormControlLabel } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
// routes
import { PATIENT_PATH_AUTH } from 'src/routes/paths';

import { useFormik } from 'formik';

import { useDispatch } from 'react-redux';
import { PatientLogin } from '../../config/PatientAuthApi';

// ----------------------------------------------------------------------

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      emailOrGovId: '',
      password: '',
      remember: true,
    },
    validationSchema: Yup.object().shape({
      emailOrGovId: Yup.string()
        .test('emailOrGovId', 'Enter a valid email or government ID', function (value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
          const govIdRegex = /^\d{6,}$/; // Government ID as a numeric value with at least 6 digits
          // Check if it's either a valid email or a valid government ID
          return emailRegex.test(value) || govIdRegex.test(value);
        })
        .required('This field is required'), // Ensure the field is not empty
      password: Yup.string().required('Password is required'),
      remember: Yup.boolean(),
    }),
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      const obj = {
        government_id: values.emailOrGovId || '',
        password: values.password || '',
        login_type: 'Web',
        device_key: '',
      };
      dispatch(PatientLogin(obj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            resetForm();
          }
        });
    },
  });

  const { errors, touched, values, isSubmitting, handleSubmit, getFieldProps } = formik;

  const handleShowPassword = () => {
    setShowPassword((show) => !show);
  };

  return (
    <form autoComplete="off" noValidate onSubmit={handleSubmit}>
      <Stack spacing={3}>
        {errors.afterSubmit && <Alert severity="error">{errors.afterSubmit}</Alert>}

        <TextField
          sx={{ m: 0 }}
          focused
          size="small"
          fullWidth
          autoComplete="username"
          type="email"
          label="Email / Government ID"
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
