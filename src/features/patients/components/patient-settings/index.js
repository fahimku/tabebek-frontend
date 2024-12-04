import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { Box, Divider, Grid } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetPatientSettings, UpdatePatientSettings } from '../../config/PatientApi';
import { useParams } from 'react-router-dom';
import { pWrapper } from '../AddUpdatePatient';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const PatientSettings = () => {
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
      sent_email_billing: false,
      sent_sms_billing: false,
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
          setValue('sent_email_billing', newObj?.sent_email_billing);
          setValue('sent_sms_billing', newObj?.sent_sms_billing);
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
        sent_email_billing: data?.sent_email_billing || false,
        sent_sms_billing: data?.sent_sms_billing || false,
      },
    };
    dispatch(UpdatePatientSettings(body));
  };

  return (
    <>
      <Box sx={pWrapper}>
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
          <Grid item xs={12} md={9}>
            <MuiCheckBox
              name="block_on_this_limit"
              label={t('Block on this limit')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Grid container>
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('Portal Settings')}</HeadTitle>
                </TitleWrapper>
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
                  name="allow_remainders"
                  label={t('Allow Reminders')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_webapp_appt"
                  label={t('Allow appointments')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_cancel_appt"
                  label={t('Allow Cancel Appointments')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_status_change"
                  label={t('Allow Status Change')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_add_docs"
                  label={t('Allow Add Documents')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_notifications"
                  label={t('Allow Notifications')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_service_type"
                  label={t('Allow Service Type')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_purchases"
                  label={t('Allow Purchases')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_payments"
                  label={t('Allow Payments')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={3}>
            <Grid container>
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('Application Settings')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_webapp_appt1"
                  label={t('Allow appointments')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_cancel_appt1"
                  label={t('Allow Cancel Appointments')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_status_change1"
                  label={t('Allow Status Change')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_add_docs1"
                  label={t('Allow Add Documents')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_notifications1"
                  label={t('Allow Notifications')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_service_type1"
                  label={t('Allow Service Type')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_purchases1"
                  label={t('Allow Purchases')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="allow_payments1"
                  label={t('Allow Payments')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="sent_sms_billing"
                  label="Allow Send SMS billing"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="sent_email_billing"
                  label="Allow Send Email billing"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={3} />
          <Grid item xs={12} md={3} />
          <Grid item xs={12}>
            <Divider />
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
              name="in_active"
              label={t('In-active')}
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
      </Box>
    </>
  );
};

export default PatientSettings;
