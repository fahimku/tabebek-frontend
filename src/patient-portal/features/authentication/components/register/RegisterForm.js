import * as Yup from 'yup';
import { useEffect, useState } from 'react';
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

import ReactCountryFlag from 'react-country-flag';
import { country_list } from 'src/services/shared/SharedObjects';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { GetHospitalList, PatientRegisterVerifyMobileOtp } from '../../config/PatientAuthApi';

import moment from 'moment';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const { patientHospitalList } = useSelector((s) => s.PatientAuthSlice);

  const RegisterSchema = Yup.object().shape({
    // firstName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('First name required'),
    // lastName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Last name required'),
    email: Yup.string().email('Email must be a valid email address').required('Email is required'),
    hospital: Yup.object().required('Hospital selection is required'),
    governmentId: Yup.string().required('Government ID is required'),
    nationality: Yup.object().required('Country is required'),
    maritalStatus: Yup.string().required('Marital status is required'),
    religion: Yup.string().required('Religion is required'),
    dob: Yup.date().max(moment(), 'Date of birth cannot be in the future').required('Date of birth is required'),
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
  console.log('hllo -->', moment().subtract(1, 'days').format('DD-MM-YYYY'));
  const formik = useFormik({
    initialValues: {
      // firstName: '',
      // lastName: '',
      hospital: null,
      governmentId: '',
      email: '',
      nationality: null,
      maritalStatus: '',
      religion: '',
      password: '',
      confirmPassword: '',
      dob: moment().subtract(1, 'days').format('MM-DD-YYYY'),
    },

    validationSchema: RegisterSchema,
    onSubmit: async (
      {
        hospital,
        governmentId: government_id,
        email,
        dob,
        nationality,
        maritalStatus: marital_status,
        religion,
        password,
        confirmPassword,
      },
      { setErrors, setSubmitting, resetForm }
    ) => {
      const obj = {
        phone_number: '966543982551',
        otp: '7590',
        register_type: 'Web',
        device_key: '12345678dfghjkl',
        hospital_id: hospital?.id || '',
        government_id,
        email,
        dob,
        marital_status,
        religion,
        nationality,
      };
      dispatch(PatientRegisterVerifyMobileOtp(obj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            resetForm();
          }
        });
    },
  });

  const { errors, touched, handleSubmit, isSubmitting, getFieldProps, setFieldValue } = formik;
  console.log(formik);
  useEffect(() => {
    dispatch(GetHospitalList())
      .unwrap()
      .then(({ data }) => {
        console.log('data ::', data);
      });
  }, []);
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
              options={patientHospitalList || []}
              fullWidth
              size="small"
              focused
              getOptionLabel={(opt) => opt.name}
              onChange={(e, value) => setFieldValue('hospital', value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  focused
                  placeholder={t('select_hospital')}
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
              label={t('email_address')}
              type="email"
              {...getFieldProps('email')}
              error={Boolean(touched.email && errors.email)}
              helperText={touched.email && errors.email}
            />
          </Grid>
          {/* Government ID */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              focused
              label={t('government_id')}
              {...getFieldProps('governmentId')}
              error={Boolean(touched.governmentId && errors.governmentId)}
              helperText={touched.governmentId && errors.governmentId}
            />
          </Grid>

          <Grid item xs={6}>
            <CustomDatePicker
              label={t('dob')}
              selected={formik.values.dob}
              maxDate={moment().format('MM-DD-YYYY')}
              onChange={(date) => {
                formik.setFieldValue('dob', date);
              }}
              isClearable={false}
            />
          </Grid>

          <Grid item xs={6}>
            <Autocomplete
              size="small"
              fullWidth
              options={country_list || []}
              isOptionEqualToValue={(option, value) => option?.value === value?.value}
              getOptionLabel={(option) => option?.label || ''}
              value={formik.values.nationality || null}
              onChange={(_, newValue) => {
                setFieldValue('nationality', newValue);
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
                  label={t('nationality')}
                  error={Boolean(touched.nationality && errors.nationality)}
                  helperText={touched.nationality && errors.nationality}
                  size="small"
                  focused
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: formik.values.nationality?.code && (
                      <ReactCountryFlag countryCode={formik.values.nationality?.code || ''} svg />
                    ),
                  }}
                />
              )}
            />
          </Grid>
          {/* Marital Status */}
          <Grid item xs={12} sm={6}>
            <FormControl focused fullWidth size="small">
              <InputLabel shrink>{t('marital_status')}</InputLabel>
              <Select
                {...getFieldProps('maritalStatus')}
                error={Boolean(touched.maritalStatus && errors.maritalStatus)}
                displayEmpty
              >
                <MenuItem value="" disabled>
                  Choose...
                </MenuItem>
                <MenuItem value="married">Married</MenuItem>
                <MenuItem value="unmarried">Unmarried</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          {/* Religion */}
          <Grid item xs={12} sm={6}>
            <FormControl focused fullWidth size="small">
              <InputLabel shrink>{t('religion')}</InputLabel>
              <Select displayEmpty {...getFieldProps('religion')} error={Boolean(touched.religion && errors.religion)}>
                <MenuItem value="" disabled>
                  Choose...
                </MenuItem>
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
              label={t('password')}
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
