import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { Grid } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { toast } from 'react-toastify';

const PatientSettings = () => {
  const { control, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      credit_limit: '',
      block_on_this_limit: false,
      allow_sms: false,
      allow_email: false,
      allow_reminders: false,
      web_application_appts: false,
      mobile_application_appts: false,
      black_list: false,
    },
  });
  const dispatch = useDispatch();

  const handlePatientSettings = (data) => {
    console.log(data);
    toast.warn('working on this section.');
    // const body = {
    //   allow_bulk: watch('allow_bulk') || false,
    // };
    // dispatch(updateServiceSetting({ id, ...body }));
  };

  return (
    <>
      <Grid
        container
        marginTop
        spacing={1}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handlePatientSettings(data))}
      >
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="credit_limit"
            label={t('Credit Limit')}
            type="number"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox
            name="block_on_this_limit"
            label={t('Block on this limit')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="allow_sms"
            label={t('Allow SMS')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="allow_email"
            label={t('Allow Email')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="allow_reminders"
            label={t('Allow Reminders')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="web_application_appts"
            label={t('Allow Web application appointments')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="mobile_application_appts"
            label={t('Allow Mobile application appointments')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            '.MuiTypography-root': {
              color: (t) => t.palette.secondary.main,
            },
          }}
        >
          <MuiCheckBox
            name="black_list"
            label={t('BLACK LIST THIS PATIENT')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" text={t('Save')} />
        </Grid>
      </Grid>
    </>
  );
};

export default PatientSettings;
