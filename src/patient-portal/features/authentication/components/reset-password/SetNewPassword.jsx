import { useState } from 'react';
import { t } from 'i18next';
// material
import { TextField, InputAdornment, IconButton, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
// ----------------------------------------------------------------------

export default function SetNewPassword({ formik }) {
  const { isSubmitting, handleSubmit } = formik;
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form autoComplete="off" noValidate onSubmit={handleSubmit}>
      <Stack spacing={3}>
        <TextField
          fullWidth
          sx={{ 
            m: 0,
            '& .MuiInputBase-input': {
              fontWeight: 400,
              fontSize: '16px'
            }
          }}
          autoComplete="current-password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          focused
          size="small"
          {...formik.getFieldProps('password')}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword((old) => !old)} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          error={Boolean(formik.touched.password && formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
        />

        <TextField
          fullWidth
          size="small"
          focused
          sx={{ 
            mt: 2, 
            mb: 4,
            '& .MuiInputBase-input': {
              fontWeight: 400,
              fontSize: '16px'
            }
          }}
          label="Confirm Password"
          type={'password'}
          {...formik.getFieldProps('confirmPassword')}
          error={Boolean(formik.touched.confirmPassword && formik.errors.confirmPassword)}
          helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
        />

        <LoadingButton fullWidth type="submit" variant="contained" loading={isSubmitting}>
          {t('submit')}
        </LoadingButton>
      </Stack>
    </form>
  );
}
