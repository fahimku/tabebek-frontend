import PropTypes from 'prop-types';
import { Form, FormikProvider } from 'formik';
import { t } from 'i18next';
// material
import { LoadingButton } from '@mui/lab';
import { TextField, Alert, Stack } from '@mui/material';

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
