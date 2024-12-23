import { Box, Grid, Typography } from "@mui/material"
import { pWrapper } from "../../AddUpdatePatient"
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { GetPatientSettings, UpdatePatientSettings } from "src/features/patients/config/PatientApi";
import MuiSwitch from "src/components/form/MuiSwitch";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import { t } from "i18next";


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
        activity_logs:false,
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
      },
    };
    dispatch(UpdatePatientSettings(body)).unwrap().then(({ data }) => {
      if (data?.success) {
        dispatch(GetPatientSettings(id))
      }
    })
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
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_sms"
                          label={t('Allow SMS')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body" sx={{ ml: 0.5 }}>
                          Allow SMS
                        </Typography>
                        <MuiSwitch
                          name="allow_sms"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_email"
                          label={t('Allow Email')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Email</Typography>
                        <MuiSwitch
                          name="allow_email"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_remainders"
                          label={t('Allow Reminders')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Reminders</Typography>
                        <MuiSwitch
                          name="allow_remainders"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_webapp_appt"
                          label={t('Allow appointments')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Appointments</Typography>
                        <MuiSwitch
                          name="allow_webapp_appt"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_cancel_appt"
                          label={t('Allow Cancel Appointments')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Cancel Appointments</Typography>
                        <MuiSwitch
                          name="allow_cancel_appt"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_status_change"
                          label={t('Allow Status Change')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Status Change</Typography>
                        <MuiSwitch
                          name="allow_status_change"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_add_docs"
                          label={t('Allow Add Documents')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Add Documents</Typography>
                        <MuiSwitch
                          name="allow_add_docs"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_notifications"
                          label={t('Allow Notifications')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Notifications</Typography>
                        <MuiSwitch
                          name="allow_notifications"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_service_type"
                          label={t('Allow Service Type')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Service Type</Typography>
                        <MuiSwitch
                          name="allow_service_type"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_purchases"
                          label={t('Allow Purchases')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Purchases</Typography>
                        <MuiSwitch
                          name="allow_purchases"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sx={itemStyle}>
                        {/* <MuiCheckBox
                          name="allow_payments"
                          label={t('Allow Payments')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
                        <Typography variant="body">Allow Payments</Typography>
                        <MuiSwitch
                          name="allow_payments"
                          control={control}
                          rules={{
                            required: false,
                          }}
                        />
          </Grid>
          <Grid item xs={12} sx={itemStyle}>
            {/* <MuiCheckBox
                          name="allow_payments"
                          label={t('Allow Payments')}
                          control={control}
                          rules={{
                            required: false,
                          }}
                        /> */}
            <Typography variant="body">Allow Credential</Typography>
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
  )
}

export default PortalSettings
const itemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};