import { Box, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSwitch from 'src/components/form/MuiSwitch';
import BadgeCom from 'src/components/shared/BadgeCom';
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
      allow_cancel_appt1: false,
      allow_webapp_aapt1: false,
      allow_status_change1: false,
      allow_add_docs1: false,
      allow_notifications1: false,
      allow_service_type1: false,
      allow_purchases1: false,
      allow_payments1: false,

    },
  });

  const booleanFields = [
    'allow_cancel_appt1',
    'allow_webapp_aapt1',
    'allow_status_change1',
    'allow_add_docs1',
    'allow_notifications1',
    'allow_service_type1',
    'allow_purchases1',
    'allow_payments1',
    'allow_sent_email_billing',
    'allow_sent_sms_billing',
  ]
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
          setValue('allow_webapp_aapt1', newObj?.allow_webapp_aapt1);
          setValue('allow_cancel_appt1', newObj?.allow_cancel_appt1);
          setValue('allow_status_change1', newObj?.allow_status_change1);
          setValue('allow_add_docs1', newObj?.allow_add_docs1);
          setValue('allow_notifications1', newObj?.allow_notifications1);
          setValue("allow_service_type1", newObj?.allow_service_type1);
          setValue('allow_purchases1', newObj?.allow_purchases1);
          setValue("allow_payments1", newObj?.allow_payments1);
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
  const handleCheckAll = (e) => {
    const isChecked = e.target.checked;
    booleanFields.forEach(field => {
      setValue(field, isChecked);
    });
  };
  const watchedBooleanFields = watch(booleanFields);
  useEffect(() => {
    const allChecked = watchedBooleanFields.every(value => value === true);
    setValue('check_all', allChecked);
  }, [watchedBooleanFields, setValue]);
  return (
    <>
      <Box>
        <Grid
          container
          marginTop
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handlePatientSettings(data))}
        >
          <Grid item xs={12} textAlign={"right"}>
            <Typography variant="body" sx={{ mr: 2 }} >
              {t('Check All')}
            </Typography>

            <MuiSwitch
              name="check_all"
              control={control}
              changehandler={handleCheckAll}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                1
              </BadgeCom>
              <Typography variant="body">Allow Appointments</Typography>
            </Box>
            <MuiSwitch
              name="allow_webapp_aapt1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>

            <Box sx={childStyle}  >
              <BadgeCom>
                6
              </BadgeCom>
              <Typography variant="body">Allow Cancel Appointments</Typography>
            </Box>
            <MuiSwitch
              name="allow_cancel_appt1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                2
              </BadgeCom>
              <Typography variant="body">Allow Status Change</Typography>
            </Box>
            <MuiSwitch
              name="allow_status_change1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                7
              </BadgeCom>
              <Typography variant="body">Allow Add Documents</Typography>
            </Box>
            <MuiSwitch
              name="allow_add_docs1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                3
              </BadgeCom>
              <Typography variant="body">Allow Notifications</Typography>
            </Box>
            <MuiSwitch
              name="allow_notifications1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                8
              </BadgeCom>
              <Typography variant="body">Allow Service Type</Typography>
            </Box>
            <MuiSwitch
              name="allow_service_type1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                4
              </BadgeCom>
              <Typography variant="body">Allow Purchases</Typography>
            </Box>
            <MuiSwitch
              name="allow_purchases1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                9
              </BadgeCom>
              <Typography variant="body">Allow Payments</Typography>
            </Box>
            <MuiSwitch
              name="allow_payments1"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                5
              </BadgeCom>
              <Typography variant="body">Allow Send SMS Billing</Typography>
            </Box>
            <MuiSwitch
              name="allow_sent_sms_billing"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                10
              </BadgeCom>
              <Typography variant="body">Allow Send Email Billing</Typography>
            </Box>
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
const childStyle = { display: "flex", alignItems: "center", gap: 1 }