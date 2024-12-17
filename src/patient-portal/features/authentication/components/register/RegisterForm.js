import { useEffect } from 'react';
import { Form, FormikProvider } from 'formik';
import moment from 'moment';
import { t } from 'i18next';
import ReactCountryFlag from 'react-country-flag';
import { Autocomplete, Grid, TextField, Alert, Box } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { country_list } from 'src/services/shared/SharedObjects';
import { useDispatch, useSelector } from 'react-redux';
import { GetHospitalList } from '../../config/PatientAuthApi';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { MuiPhoneNoFieldPP } from 'src/components/form/MuiPhoneNoFieldForPP';
import { idTypeList } from 'src/features/schedules/pages/temporary-appointments/components/AddTempPatient';

export default function RegisterForm({ formik }) {
  const dispatch = useDispatch();
  const { patientHospitalList } = useSelector((s) => s.PatientAuthSlice);

  const { errors, touched, handleSubmit, isSubmitting, getFieldProps, setFieldValue } = formik;

  useEffect(() => {
    dispatch(GetHospitalList())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) setFieldValue('hospital', data?.data && data?.data.length > 0 && data?.data[0]);
      });
  }, []);

  return (
    <FormikProvider value={formik}>
      <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
        {errors.afterSubmit && <Alert severity="error">{errors.afterSubmit}</Alert>}

        <Grid container spacing={3}>
          {/* Hospital Autocomplete */}
          <Grid item xs={12}>
            <Autocomplete
              options={patientHospitalList || []}
              fullWidth
              size="small"
              focused
              value={formik.values.hospital || null}
              getOptionLabel={(opt) => opt.name}
              onChange={(e, value) => setFieldValue('hospital', value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  required
                  focused
                  placeholder={t('select_hospital')}
                  label="Select Hospital"
                  error={Boolean(touched.hospital && errors.hospital)}
                  helperText={touched.hospital && errors.hospital}
                />
              )}
            />
          </Grid>
          {/* Hospital Autocomplete */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              focused
              required
              label={t('full_name')}
              placeholder={t('enter_full_name')}
              {...getFieldProps('full_name')}
              error={Boolean(touched.full_name && errors.full_name)}
              helperText={touched.full_name && errors.full_name}
            />
          </Grid>

          {/* Email */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              focused
              label={t('email')}
              placeholder={t('enter_email_address')}
              type="email"
              required
              {...getFieldProps('email')}
              error={Boolean(touched.email && errors.email)}
              helperText={touched.email && errors.email}
            />
          </Grid>

          <Grid item xs={12}>
            <MuiPhoneNoFieldPP
              value={formik.values.phone_number}
              onChange={(_, { inputValue }) => setFieldValue('phone_number', inputValue)}
              error={Boolean(touched.phone_number && errors.phone_number)}
              helperText={touched.phone_number && errors.phone_number}
            />
          </Grid>
          {/* Government ID */}
          <Grid item xs={12} sm={6}>
            <Autocomplete
              size="small"
              fullWidth
              options={idTypeList}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option || ''}
              value={formik.values.id_type || null}
              onChange={(_, newValue) => {
                if (newValue === 'ID') {
                  formik.setFieldValue('nationality', {
                    value: '191',
                    code: 'SA',
                    label: 'Saudi Arabia',
                    phonecode: '966',
                  });
                }
                setFieldValue('id_type', newValue);
                setFieldValue('governmentId', '');
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  required
                  label={t('id_type')}
                  placeholder="Choose..."
                  error={Boolean(touched.id_type && errors.id_type)}
                  helperText={touched.id_type && errors.id_type}
                  size="small"
                  focused
                />
              )}
            />
          </Grid>
          {/* ID Type */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              size="small"
              required
              focused
              label={formik.values.id_type || ''}
              placeholder={'123456'}
              {...getFieldProps('governmentId')}
              error={Boolean(touched.governmentId && errors.governmentId)}
              helperText={touched.governmentId && errors.governmentId}
              onChange={(event) => {
                const value = event.target.value;
                if (formik.values.id_type === 'ID' || formik.values.id_type === 'Iqama') {
                  // Allow only numeric values and limit to 10 characters
                  if (/^\d*$/.test(value) && value.length <= 10) {
                    formik.setFieldValue('governmentId', value);
                  }
                } else {
                  // Allow alphanumeric values and limit to 10 characters
                  if (/^[a-zA-Z0-9]*$/.test(value) && value.length <= 10) {
                    formik.setFieldValue('governmentId', value);
                  }
                }
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomDatePicker
              formik={formik}
              id={'dob'}
              label={t('dob') + '*'}
              selected={formik.values.dob}
              maxDate={moment().format('MM-DD-YYYY')}
              onChange={(date) => {
                formik.setFieldValue('dob', date);
              }}
              isClearable={false}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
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
                  placeholder="Choose..."
                  required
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
            <Autocomplete
              options={['Married', 'Unmarried']}
              getOptionLabel={(option) => option}
              onChange={(e, value) => setFieldValue('maritalStatus', value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={t('marital_status')}
                  {...getFieldProps('maritalStatus')}
                  error={Boolean(touched.maritalStatus && errors.maritalStatus)}
                  helperText={touched.maritalStatus && errors.maritalStatus}
                  placeholder={t('choose')}
                  fullWidth
                  size="small"
                  focused
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Autocomplete
              options={['Muslim', 'Non-Muslim']}
              getOptionLabel={(option) => option}
              onChange={(e, value) => setFieldValue('religion', value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={t('religion')}
                  {...getFieldProps('religion')}
                  placeholder={t('choose')}
                  error={Boolean(touched.religion && errors.religion)}
                  helperText={touched.religion && errors.religion}
                  fullWidth
                  size="small"
                  focused
                />
              )}
            />
          </Grid>

          {/* Password */}
          {/* <Grid item xs={12}>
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
          </Grid> */}
          {/* Confirm Password */}
          {/* <Grid item xs={12}>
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
          </Grid> */}

          {/* Submit Button */}
          <Grid item xs={12}>
            <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting}>
              Next
            </LoadingButton>
          </Grid>
        </Grid>
      </Form>
    </FormikProvider>
  );
}
