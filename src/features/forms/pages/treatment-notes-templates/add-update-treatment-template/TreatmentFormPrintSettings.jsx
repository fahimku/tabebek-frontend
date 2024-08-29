import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { HeadTitle } from 'src/services/shared/sharedStyle';

const TreatmentFormPrintSettings = ({ control }) => {
  return (
    <>
      <Grid item xs={12}>
        <HeadTitle>{t('Printing settings')}</HeadTitle>
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="include_patient_address"
          label="show the patient's address"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="include_patient_dob"
          label="show the patient's date of birth"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="include_patient_medicare"
          label="show the patient's medicare number"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="include_patient_reference_number"
          label="show the patient's reference number"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="include_patient_occupation"
          label="show the patient's occupation"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <HeadTitle>{t('form_settings')}</HeadTitle>
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="attach_body_charts"
          label={t('attach_body_charts')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="attach_service"
          label={t('attach_service')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="attach_diagnosis"
          label={t('attach_diagnosis')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </>
  );
};

export default TreatmentFormPrintSettings;
