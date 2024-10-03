import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const PtCashInvoicePatient = ({ control, watch }) => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('patient')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField name="patient_id" label={t('name')} inputValue={watch('patient_id')} disabled={true} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField name="bill_type" label={t('bill_type')} inputValue={watch('bill_type')} disabled={true} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_gender"
            label={t('gender')}
            inputValue={watch('patient_gender')}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_IqamaID"
            label={t('iqama_id_no')}
            inputValue={watch('patient_IqamaID')}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_advance_amount"
            label={t('advance_amt')}
            inputValue={watch('patient_advance_amount')}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField name="due_amount" label={t('Due Amount')} inputValue={watch('due_amount')} disabled={true} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_country"
            label={t('country')}
            inputValue={watch('patient_country')}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField name="staff_id" label={t('practitioner')} inputValue={watch('staff_id')} disabled={true} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="business_unit_id"
            label={t('Branch')}
            inputValue={watch('business_unit_id')?.name}
            disabled={true}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default PtCashInvoicePatient;
