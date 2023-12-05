import * as Yup from 'yup';
import { Autocomplete, Box, Grid, TextField } from '@mui/material';
import React from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { invoiceWrapper } from '../../features/billing/components/Invoices';
import SearchInvoicePatient from '../../features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { useFormik, Form, FormikProvider } from 'formik';
import { LoadingButton } from '@mui/lab';

const AddReceipt = () => {
  const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Email must be a valid email address').required('Email is required'),
    contact: Yup.string().max(255).required('Contact is required'),
  });

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
  };

  const formik = useFormik({
    initialValues: {
      email: '',
      contact: '',
      remember: true,
    },
    validationSchema: LoginSchema,
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      try {
        console.log(values);
        // await login(values.email, values.password);
        // enqueueSnackbar('Login success', {
        //   variant: 'success',
        //   action: (key) => <Box>error</Box>,
        // });
        // if (isMountedRef.current) {
        //   setSubmitting(false);
        // }
      } catch (error) {
        console.error(error);
        // resetForm();
        // if (isMountedRef.current) {
        //   setSubmitting(false);
        //   setErrors({ afterSubmit: error.message });
        // }
      }
    },
  });

  const { errors, touched, values, isSubmitting, handleSubmit, getFieldProps, setFieldValue } = formik;

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/billings/3" />
            {t('new receipt')}
          </HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={invoiceWrapper}>
        <FormikProvider value={formik}>
          <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
            <Grid container spacing={2} marginTop>
              <Grid item xs={7}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      autoComplete="username"
                      type="email"
                      label="Email address"
                      {...getFieldProps('email')}
                      error={Boolean(touched.email && errors.email)}
                      helperText={touched.email && errors.email}
                    />
                    {/* <SearchInvoicePatient fetchData={handlePatientName} /> */}
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      id="contact-autocomplete"
                      options={[1, 2, 3, 4, 5]}
                      getOptionLabel={(contact) => `${contact}`}
                      onChange={(e, value) => setFieldValue('contact', value || '')}
                      //   onOpen={handleBlur}
                      includeInputInList
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          error={Boolean(touched.contact && errors.contact)}
                          fullWidth
                          helperText={touched.contact && errors.contact}
                          label="Contact Person"
                          name="contact"
                          variant="outlined"
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <LoadingButton fullWidth size="large" type="submit" variant="contained" loading={isSubmitting}>
                      Login
                    </LoadingButton>
                  </Grid>
                </Grid>
                {/* <Grid item xs={12} md={6}>
              <Autocomplete
                multiple
                sx={insuranceStyle}
                limitTags={1}
                size="small"
                options={receiptCustomersList || []}
                disableCloseOnSelect={true}
                getOptionLabel={(option) => option?.name || ''}
                value={selectedCustomers}
                onChange={(_, newValue) => {
                  setSelectedCustomers(newValue);
                }}
                renderTags={(tagValue, getTagProps) =>
                  tagValue
                    ?.slice(0, 2)
                    ?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
                }
                renderOption={(props, option, { selected }) => (
                  <li {...props}>
                    <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                  </li>
                )}
                renderInput={(params) => (
                  <TextField focused {...params} label="Customers" placeholder="Select multiple.." />
                )}
                onOpen={() => {
                  if (receiptCustomersList?.length === 0) {
                    dispatch(ReceiptCustomers());
                  }
                }}
              />
            </Grid> */}
              </Grid>
            </Grid>
          </Form>
        </FormikProvider>
      </Box>
    </>
  );
};

export default AddReceipt;
