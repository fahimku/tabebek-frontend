import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { HeadTitle } from 'src/services/shared/sharedStyle';
import { TemplateNoteSettingUpdate } from '../config/TreatmentNotesTemplatesApi';

const TemplateSettings = ({ data }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      include_patient_address: false,
      include_patient_dob: false,
      include_patient_medicare: false,
      show_specialist_profession: false,
      include_patient_occupation: false,
      include_patient_reference_number: false,
      attach_service: false,
      attach_diagnosis: false,
      attach_body_charts: false,
      print_added_notes: false,
    },
  });
  const handleSaveData = (data) => {
    dispatch(TemplateNoteSettingUpdate({ id, ...data }))
      .unwrap()
      .then(({ data }) => {});
  };

  return (
    <Grid container component="form" noValidate onSubmit={handleSubmit(handleSaveData)}>
      <Grid item xs={12}>
        <HeadTitle>{t('Printing settings')}</HeadTitle>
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
          name="show_specialist_profession"
          label={t('show_specialist_profession')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="print_added_notes"
          label={t('print_added_notes')}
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
          label={t('add_body_charts')}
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
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <MuiSubmitBtn variant="contained" text="Save" />
      </Grid>
    </Grid>
  );
};

export default TemplateSettings;
