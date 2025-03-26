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
import { useSelector } from 'react-redux';

const TemplateSettings = ({ data }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { treatmentNoteObj } = useSelector((s) => s.TreatmentNotesTemplatesSlice);

  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      include_patient_address: treatmentNoteObj?.include_patient_address || false,
      include_patient_occupation: treatmentNoteObj?.include_patient_occupation || false,
      include_patient_medicare: treatmentNoteObj?.include_patient_medicare || false,
      include_patient_dob: treatmentNoteObj?.include_patient_dob || false,
      include_patient_reference_number: treatmentNoteObj?.include_patient_reference_number || false,
      show_specialist_profession: treatmentNoteObj?.show_specialist_profession || false,
      attach_service: treatmentNoteObj?.attach_service || false,
      attach_diagnosis: treatmentNoteObj?.attach_diagnosis || false,
      attach_body_charts: treatmentNoteObj?.attach_body_charts || false,
      print_added_notes: treatmentNoteObj?.print_added_notes || false,
      print_doctor_first_and_last_name: treatmentNoteObj?.print_doctor_first_and_last_name || false,
      default_appointment_form: treatmentNoteObj?.default_appointment_form || false,
      default_bulk_appointment_form : treatmentNoteObj?.default_bulk_appointment_form || false,
      business_unit_stamp_print: treatmentNoteObj?.business_unit_stamp_print || false,
      user_stamp_print: treatmentNoteObj?.user_stamp_print || false,
      bg_colour: treatmentNoteObj?.bg_colour || false,
      box_border_color: treatmentNoteObj?.box_border_color || false,
      user_ids: ""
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
          label={t('patients_date_of_birth')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <MuiCheckBox
          name="include_patient_medicare"
          label={t('patients_medicare_number')}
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
        <MuiCheckBox
          name="print_doctor_first_and_last_name"
          label={t('print_doctor_first_and_last_name')}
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
      <Grid item xs={12}>
        <MuiCheckBox
          name="default_appointment_form"
          label={t('Default Appointment form')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <MuiSubmitBtn variant="contained" text={t('save')} />
      </Grid>
    </Grid>
  );
};

export default TemplateSettings;
