import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import FindPatientInput from './FindPatientInput';

const TransferBalanceModal = ({ open, close, selectedPatientBalance }) => {
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {},
  });
  const { singlePatientView } = useSelector((state) => state.PatientSlice);
  console.log(selectedPatientBalance);

  const [patient, setPatient] = useState(null);

  const handleSendOtp = (data) => {
    console.log(data);
  };

  const handelCancel = () => {
    close();
  };
  return (
    <>
      <MuiDialog open={open} close={close} title={t('Transfer')} size="sm">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleSendOtp(data))}
        >
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="from_patient_id"
              label={t('From')}
              disabled={true}
              inputValue={`${singlePatientView?.patient_mrn || ''} - ${singlePatientView?.first_name || ''} ${
                singlePatientView?.family_name || ''
              }`}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FindPatientInput name="to_patient_id" label="To" setPatient={setPatient} control={control} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="amount"
              label={t('Amount')}
              type="number"
              isRequired={true}
              inputValue="400"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              type="button"
              width="6rem"
              height="2.2rem"
              variant="outlined"
              text="Cancel"
              onClick={() => handelCancel()}
            />
            <MuiSubmitBtn width="6rem" height="2.2rem" variant="contained" text="Send OTP" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default TransferBalanceModal;
