import * as Yup from 'yup';
import { useState } from 'react';
import { Icon } from '@iconify/react';
import { useFormik, Form, FormikProvider } from 'formik';
import { useSnackbar } from 'notistack';
import {
  Autocomplete,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  InputAdornment,
  Alert,
  Box,
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import eyeFill from '@iconify/icons-eva/eye-fill';
import eyeOffFill from '@iconify/icons-eva/eye-off-fill';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ReactCountryFlag from 'react-country-flag';
import { country_list } from 'src/services/shared/SharedObjects';
import { t } from 'i18next';

const hospitals = ['Hospital A', 'Hospital B', 'Hospital C'];

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();

  const RegisterSchema = Yup.object().shape({
    // firstName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('First name required'),
    // lastName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Last name required'),
    email: Yup.string().email('Email must be a valid email address').required('Email is required'),
    hospital: Yup.string().required('Hospital selection is required'),
    governmentId: Yup.string().required('Government ID is required'),
    country: Yup.string().required('Country is required'),
    maritalStatus: Yup.string().required('Marital status is required'),
    religion: Yup.string().required('Religion is required'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .matches(
        /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).*$/,
        'Password must contain at least one uppercase letter, one number, and one special character'
      )
      .required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm Password is required'),
  });

  const formik = useFormik({
    initialValues: {
      // firstName: '',
      // lastName: '',
      hospital: '',
      governmentId: '',
      email: '',
      country: '',
      maritalStatus: '',
      religion: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: RegisterSchema,
    onSubmit: async (values, { setErrors, setSubmitting }) => {
      try {
        enqueueSnackbar('Register success', { variant: 'success' });
        setSubmitting(false);
      } catch (error) {
        console.error(error);
        setErrors({ afterSubmit: error.message });
        setSubmitting(false);
      }
    },
  });

  const { errors, touched, handleSubmit, isSubmitting, getFieldProps, setFieldValue } = formik;

  return (
    <FormikProvider value={formik}>
      <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
        {errors.afterSubmit && <Alert severity="error">{errors.afterSubmit}</Alert>}

        <Grid container spacing={3}>
          {/* First Name and Last Name */}
          {/* <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              focused
              label="First name"
              {...getFieldProps('firstName')}
              error={Boolean(touched.firstName && errors.firstName)}
              helperText={touched.firstName && errors.firstName}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              focused
              fullWidth
              size="small"
              label="Last name"
              {...getFieldProps('lastName')}
              error={Boolean(touched.lastName && errors.lastName)}
              helperText={touched.lastName && errors.lastName}
            />
          </Grid> */}
          {/* Hospital Autocomplete */}
          <Grid item xs={12}>
            <Autocomplete
              options={hospitals}
              fullWidth
              size="small"
              focused
              onChange={(e, value) => setFieldValue('hospital', value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  label="Select Hospital"
                  error={Boolean(touched.hospital && errors.hospital)}
                  helperText={touched.hospital && errors.hospital}
                />
              )}
            />
          </Grid>
          {/* Email */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              focused
              label="Email address"
              type="email"
              {...getFieldProps('email')}
              error={Boolean(touched.email && errors.email)}
              helperText={touched.email && errors.email}
            />
          </Grid>
          {/* Government ID */}
          <Grid item xs={6}>
            <TextField
              fullWidth
              size="small"
              focused
              label="Government ID"
              {...getFieldProps('governmentId')}
              error={Boolean(touched.governmentId && errors.governmentId)}
              helperText={touched.governmentId && errors.governmentId}
            />
          </Grid>

          <Grid item xs={6}>
            <Autocomplete
              size="small"
              fullWidth
              options={country_list || []}
              isOptionEqualToValue={(option, value) => option?.value === value?.value}
              getOptionLabel={(option) => option?.label || ''}
              value={formik.values.country || null}
              onChange={(_, newValue) => {
                setFieldValue('country', newValue);
              }}
              renderOption={(props, option) => (
                <li {...props}>
                  <Box component="span" mr={2}>
                    <ReactCountryFlag countryCode={option?.code} svg />
                  </Box>
                  {option?.label}
                </li>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={t('country')}
                  error={Boolean(touched.country && errors.country)}
                  helperText={touched.country && errors.country}
                  size="small"
                  focused
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: formik.values.country?.code && (
                      <ReactCountryFlag countryCode={formik.values.country?.code || ''} svg />
                    ),
                  }}
                />
              )}
            />
          </Grid>
          {/* Marital Status */}
          <Grid item xs={12} sm={6}>
            <FormControl focused fullWidth size="small">
              <InputLabel shrink>Marital Status</InputLabel>
              <Select
                {...getFieldProps('maritalStatus')}
                error={Boolean(touched.maritalStatus && errors.maritalStatus)}
              >
                <MenuItem value="married">Married</MenuItem>
                <MenuItem value="unmarried">Unmarried</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          {/* Religion */}
          <Grid item xs={12} sm={6}>
            <FormControl focused fullWidth size="small">
              <InputLabel shrink>Religion</InputLabel>
              <Select {...getFieldProps('religion')} error={Boolean(touched.religion && errors.religion)}>
                <MenuItem value="muslim">Muslim</MenuItem>
                <MenuItem value="nonMuslim">Non-Muslim</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          {/* Password */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              focused
              size="small"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              {...getFieldProps('password')}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((prev) => !prev)}>
                      <Icon icon={showPassword ? eyeFill : eyeOffFill} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              error={Boolean(touched.password && errors.password)}
              helperText={touched.password && errors.password}
            />
          </Grid>
          {/* Confirm Password */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              focused
              size="small"
              label="Confirm Password"
              type="password"
              {...getFieldProps('confirmPassword')}
              error={Boolean(touched.confirmPassword && errors.confirmPassword)}
              helperText={touched.confirmPassword && errors.confirmPassword}
            />
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12}>
            <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting}>
              Register
            </LoadingButton>
          </Grid>
        </Grid>
      </Form>
    </FormikProvider>
  );
}
