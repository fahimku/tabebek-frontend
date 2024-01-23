import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';

const CreditNotePatientDetails = ({ pInfo }) => {
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiTextField name="patient_gender" label={t('Gender')} disabled={true} inputValue={pInfo?.gender} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField name="patient_IqamaID" label={t('ID/Iqama')} disabled={true} inputValue={pInfo?.iqama_id_no} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField name="phone" label={t('Phone')} disabled={true} inputValue={pInfo?.phone} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="advance_Amt"
          label={t('Advance Balance')}
          disabled={true}
          inputValue={pInfo?.advance_balance}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="outstaingg_amt"
          label={t('Outstanding Amount')}
          disabled={true}
          inputValue={pInfo?.due_balance}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="business_unit_id"
          label={t('Branch')}
          disabled={true}
          inputValue={logedinBusinessunitList[0]?.name}
        />
      </Grid>
    </>
  );
};

export default CreditNotePatientDetails;
