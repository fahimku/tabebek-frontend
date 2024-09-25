import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { Form, FormikProvider, useFormik } from 'formik';
// material
import { TextField, Alert, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
// hooks
import useAuth from 'src/hooks/useAuth';
import useIsMountedRef from 'src/hooks/useIsMountedRef';
import { t } from 'i18next';

// ----------------------------------------------------------------------

ResetPasswordForm.propTypes = {
  onSent: PropTypes.func,
  onGetEmail: PropTypes.func,
};

export default function ResetPasswordForm({ formik }) {
  const { errors, touched, isSubmitting, handleSubmit, getFieldProps } = formik;

  return (
    <FormikProvider value={formik}>
      <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {errors.afterSubmit && <Alert severity="error">{errors.afterSubmit}</Alert>}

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

          <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting}>
            {t('reset_password')}
          </LoadingButton>
        </Stack>
      </Form>
    </FormikProvider>
  );
}
