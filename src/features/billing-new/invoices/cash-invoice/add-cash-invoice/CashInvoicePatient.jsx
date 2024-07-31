import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const CashInvoicePatient = ({ control, watch }) => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Patient')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_id"
            label={t('Name')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="bill_type"
            label={t('Bill Type')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_gender"
            label={t('Gender')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_IqamaID"
            label={t('Iqama/ID')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_advance_amount"
            label={t('Advance Amount')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="due_amount"
            label={t('Due Amount')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="patient_country"
            label={t('Country')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="staff_id"
            label={t('Practitioner')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="business_unit_id"
            label={t('Branch')}
            inputValue={watch('business_unit_id')?.name}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default CashInvoicePatient;
