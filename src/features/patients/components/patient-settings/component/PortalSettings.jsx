import { Box, Grid, Typography } from '@mui/material';
import { pWrapper } from '../../AddUpdatePatient';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { GetPatientSettings, UpdatePatientSettings } from 'src/features/patients/config/PatientApi';
import MuiSwitch from 'src/components/form/MuiSwitch';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import BadgeCom from 'src/components/shared/BadgeCom';

const PortalSettings = () => {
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
      allow_service_type: false,
      allow_status_change: false,
      allow_notifications: false,
      allow_purchases: false,
      allow_payments: false,
      allow_cancel_appt: false,
      allow_add_docs: false
    },
  });
  const booleanFields = [
    "allow_sms",
    "allow_email",
    "allow_remainders",
    "allow_webapp_appt",
    "allow_mobapp_appt",
    "black_list",
    "allow_sent_email_billing",
    "allow_sent_sms_billing",
    'is_active_access',
    'activity_logs',
    'allow_whatsapp',
    'allow_service_type',
    'allow_status_change',
    'allow_notifications',
    'allow_purchases',
    'allow_cancel_appt',
    'allow_add_docs',
    'allow_payments'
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
          setValue('is_active_access', newObj?.is_active_access);
          setValue('activity_logs', newObj?.activity_logs);
          setValue('allow_whatsapp', newObj?.allow_whatsapp);
          setValue('allow_service_type', newObj?.allow_service_type);
          setValue('allow_status_change', newObj?.allow_status_change);
          setValue('allow_notifications', newObj?.allow_notifications);
          setValue('allow_purchases', newObj?.allow_purchases);
          setValue('allow_cancel_appt', newObj?.allow_cancel_appt);
          setValue('allow_add_docs', newObj?.allow_add_docs);
          setValue('allow_payments', newObj?.allow_payments);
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
        allow_service_type: data?.allow_service_type || false,
      },
    };
    dispatch(UpdatePatientSettings(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(GetPatientSettings(id));
        }
      });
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
          // spacing={2}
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
              <Typography variant="body" sx={{ ml: 0.5 }}>
                Allow SMS
              </Typography>
            </Box>
            <MuiSwitch
              name="allow_sms"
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
              <Typography variant="body">Allow Email</Typography>
            </Box>
            <MuiSwitch
              name="allow_email"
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
              <Typography variant="body">Allow Whatsapp</Typography>
            </Box>
            <MuiSwitch
              name="allow_whatsapp"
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
              <Typography variant="body">Allow Reminders</Typography>
            </Box>
            <MuiSwitch
              name="allow_remainders"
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
              <Typography variant="body">Allow Appointments</Typography>
            </Box>
            <MuiSwitch
              name="allow_webapp_appt"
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
              <Typography variant="body">Allow Cancel Appointments</Typography>
            </Box>
            <MuiSwitch
              name="allow_cancel_appt"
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
              <Typography variant="body">Allow Status Change</Typography>
            </Box>
            <MuiSwitch
              name="allow_status_change"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                11
              </BadgeCom>
              <Typography variant="body">Allow Add Documents</Typography>
            </Box>
            <MuiSwitch
              name="allow_add_docs"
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
              <Typography variant="body">Allow Notifications</Typography>
            </Box>
            <MuiSwitch
              name="allow_notifications"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                12
              </BadgeCom>
              <Typography variant="body">Allow Service Type</Typography>
            </Box>
            <MuiSwitch
              name="allow_service_type"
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
              <Typography variant="body">Allow Purchases</Typography>
            </Box>
            <MuiSwitch
              name="allow_purchases"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={itemStyle}>
            <Box sx={childStyle}  >
              <BadgeCom>
                13
              </BadgeCom>
              <Typography variant="body">Allow Payments</Typography>
            </Box>
            <MuiSwitch
              name="allow_payments"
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
              <Typography variant="body">Allow Credential</Typography>
            </Box>
            <MuiSwitch
              name="is_active_access"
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
  );
};

export default PortalSettings;
const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const childStyle = { display: "flex", alignItems: "center", gap: 1 }