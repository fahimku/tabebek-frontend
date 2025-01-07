import { Box, Divider, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSwitch from 'src/components/form/MuiSwitch';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetPatientSettings, UpdatePatientSettings } from 'src/features/patients/config/PatientApi';

const OtherSettings = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef(false);
  const { control, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      credit_limit: '',
      block_on_this_limit: false,
      allow_sms: false,
      allow_email: false,
      allow_remainders: false,
      allow_webapp_appt: false,
      allow_mobapp_appt: false,
      black_list: false,
      in_active: false,
      allow_sent_email_billing: false,
      allow_sent_sms_billing: false,
      is_active_access: false,
      activity_logs: false,
    },
  });

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetPatientSettings(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          setValue('credit_limit', newObj?.credit_limit);
          setValue('block_on_this_limit', newObj?.block_on_this_limit);
          setValue('allow_sms', newObj?.allow_sms);
          setValue('allow_email', newObj?.allow_email);
          setValue('allow_remainders', newObj?.allow_remainders);
          setValue('allow_webapp_appt', newObj?.allow_webapp_appt);
          setValue('allow_mobapp_appt', newObj?.allow_mobapp_appt);
          setValue('black_list', newObj?.black_list);
          setValue('allow_sent_email_billing', newObj?.sent_email_billing);
          setValue('allow_sent_sms_billing', newObj?.sent_sms_billing);
          setValue('is_active_access', newObj?.is_active_access);
          setValue('activity_logs', newObj?.activity_logs);
          setValue('in_active', newObj?.in_active);
        }
      });
  }, []);

  const handlePatientSettings = (data) => {
    const body = {
      id,
      obj: {
        credit_limit: data?.credit_limit || '',
        block_on_this_limit: data?.block_on_this_limit || false,
        allow_sms: data?.allow_sms || false,
        allow_email: data?.allow_email || false,
        allow_remainders: data?.allow_remainders || false,
        allow_webapp_appt: data?.allow_webapp_appt || false,
        allow_mobapp_appt: data?.allow_mobapp_appt || false,
        black_list: data?.black_list || false,
        sent_email_billing: data?.allow_sent_email_billing || false,
        sent_sms_billing: data?.allow_sent_sms_billing || false,
        is_active_access: data?.is_active_access || false,
        activity_logs: data?.activity_logs || false,
        in_active: data?.in_active || false,
        allow_whatsapp: data?.allow_whatsapp || false,
      },
    };
    dispatch(UpdatePatientSettings(body));
  };

  return (
    <Box>
      <Grid
        container
        marginTop
        spacing={2}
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
        <Grid
          item
          xs={12}
          md={9}
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: (t) => t.spacing(2) }}
        >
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
          <Divider />
        </Grid>

        <Grid
          item
          xs={12}
          sx={itemStyle}
        >
          {/* <MuiCheckBox
            name="black_list"
            label={t('BLACK LIST THIS PATIENT')}
            control={control}
            rules={{
              required: false,
            }}
          /> */}
          <Typography variant='body'>
            BLACK LIST THIS PATIENT
          </Typography>
          <MuiSwitch
            name="black_list"
            control={control}
            rules={{
              required: false,
            }} 
          />
        </Grid>
        <Grid
          item
          xs={12}
          sx={itemStyle}
        >
          {/* <MuiCheckBox
            name="in_active"
            label={t('In-active')}
            control={control}
            rules={{
              required: false,
            }}
          /> */}
          <Typography variant='body'>
            In active
          </Typography>
          <MuiSwitch
            name="in_active"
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
    </Box>
  );
};

export default OtherSettings;

const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};