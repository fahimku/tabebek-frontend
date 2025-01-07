import React, { useState } from 'react';
import Button from '@mui/material/Button';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Grid, IconButton } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import { PatientFileAccess } from '../config/PatientApi';

const FileAccessPasswordModal = ({ pID, buID, setHasAccess, showPasswordModal, closePasswordModal }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      password: '',
      remarks: '',
    },
  });
  const [showPassword, setShowPassword] = useState(true);

  const handleFormSubmit = (data) => {
    const body = {
      patient_id: pID,
      remark: data?.remarks,
      password: data?.password,
      business_unit_id: buID,
      section: 'Medical Record',
    };
    dispatch(PatientFileAccess(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          reset();
          closePasswordModal();
          setHasAccess(true);
        }
      });
  };

  return (
    <>
      <MuiDialog open={showPasswordModal} close={closePasswordModal} title={t('Enter Access Password')} size="xs">
        <Grid container spacing={2} paddingTop component="form" noValidate onSubmit={handleSubmit(handleFormSubmit)}>
          <Grid item xs={12}>
            <MuiTextField
              isRequired={true}
              name="password"
              label="Password"
              type={showPassword ? 'password' : 'text'}
              control={control}
              rules={{
                required: true,
              }}
            >
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </MuiTextField>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label={t('Reason')}
              name="remarks"
              multiline={true}
              rows={3}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <Button type="submit" variant="contained" color="primary">
              Submit
            </Button>
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default FileAccessPasswordModal;
