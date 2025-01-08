import { Box, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSwitch from 'src/components/form/MuiSwitch';
import { GetPatientSettings, UpdatePatientSettings } from 'src/features/patients/config/PatientApi';

const ApplicationSettings = () => {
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
          allow_sent_email_billing: false,
          allow_sent_sms_billing: false,
          is_active_access: false,
          activity_logs: false,
          allow_whatsapp: false,
          in_active: false,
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
            setValue("is_active_access", newObj?.is_active_access)
            setValue("activity_logs", newObj?.activity_logs)
            setValue('allow_whatsapp', newObj?.allow_whatsapp);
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
          allow_whatsapp: data?.allow_whatsapp || false,
          in_active: data?.in_active || false,
        },
      };
      dispatch(UpdatePatientSettings(body));
    };
  return (
    <>
      <Box>
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handlePatientSettings(data))}
        >
          <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_webapp_appt1"
                             label={t('Allow appointments')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Appointments</Typography>
                           <MuiSwitch
                             name="allow_webapp_aapt1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_cancel_appt1"
                             label={t('Allow Cancel Appointments')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Cancel Appointments</Typography>
                           <MuiSwitch
                             name="allow_cancel_appt1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_status_change1"
                             label={t('Allow Status Change')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Status Change</Typography>
                           <MuiSwitch
                             name="allow_status_change1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_add_docs1"
                             label={t('Allow Add Documents')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Add Documents</Typography>
                           <MuiSwitch
                             name="allow_add_docs1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_notifications1"
                             label={t('Allow Notifications')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Notifications</Typography>
                           <MuiSwitch
                             name="allow_notifications1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_service_type1"
                             label={t('Allow Service Type')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Service Type</Typography>
                           <MuiSwitch
                             name="allow_service_type1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_purchases1"
                             label={t('Allow Purchases')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Purchases</Typography>
                           <MuiSwitch
                             name="allow_purchases1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="allow_payments1"
                             label={t('Allow Payments')}
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Payments</Typography>
                           <MuiSwitch
                             name="allow_payments1"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="sent_sms_billing"
                             label="Allow Send SMS billing"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Send SMS Billing</Typography>
                           <MuiSwitch
                             name="allow_sent_sms_billing"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
                         <Grid item xs={12} md={6} sx={itemStyle}>
                           {/* <MuiCheckBox
                             name="sent_email_billing"
                             label="Allow Send Email billing"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           /> */}
                           <Typography variant="body">Allow Send Email Billing</Typography>
                           <MuiSwitch
                             name="allow_sent_email_billing"
                             control={control}
                             rules={{
                               required: false,
                             }}
                           />
                         </Grid>
          
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn type="submit" variant="contained" text={t('Save')} />
          </Grid>
        </Grid>
      </Box>
    </>
  )
}

export default ApplicationSettings
const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};